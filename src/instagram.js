// Instagram Graph API (oficial). Conta profissional ligada a uma Pagina do Facebook.
// Permissoes: instagram_basic, instagram_content_publish, instagram_manage_comments, pages_show_list.
import { cfg } from './config.js';

const BASE = () => `https://graph.facebook.com/${cfg.graphVersao}`;
const esperar = (ms) => new Promise((r) => setTimeout(r, ms));

export const instagramConfigurado = () => Boolean(cfg.igUserId && cfg.igToken);

async function graph(metodo, rota, params = {}) {
  const url = new URL(`${BASE()}/${rota}`);
  const corpo = new URLSearchParams({ ...params, access_token: cfg.igToken });
  let resp;
  if (metodo === 'GET') {
    for (const [k, v] of corpo) url.searchParams.set(k, v);
    resp = await fetch(url);
  } else {
    resp = await fetch(url, { method: metodo, body: corpo });
  }
  const json = await resp.json().catch(() => ({}));
  if (!resp.ok || json.error) {
    const e = json.error || {};
    throw new Error(`Instagram ${rota}: ${e.message || `HTTP ${resp.status}`}${e.code ? ` (codigo ${e.code})` : ''}`);
  }
  return json;
}

// Videos (Reels/Stories em video) precisam ser processados antes de publicar.
async function aguardarContainer(id, maxMin = 10) {
  const fim = Date.now() + maxMin * 60000;
  while (Date.now() < fim) {
    const { status_code, status } = await graph('GET', id, { fields: 'status_code,status' });
    if (status_code === 'FINISHED') return;
    if (status_code === 'ERROR' || status_code === 'EXPIRED') throw new Error(`processamento falhou: ${status || status_code}`);
    await esperar(10000);
  }
  throw new Error('video demorou demais para processar');
}

const criar = (params) => graph('POST', `${cfg.igUserId}/media`, params).then((r) => r.id);
const publicarContainer = (id) => graph('POST', `${cfg.igUserId}/media_publish`, { creation_id: id }).then((r) => r.id);

export async function publicarFoto(urlImagem, legenda) {
  const id = await criar({ image_url: urlImagem, caption: legenda });
  return publicarContainer(id);
}

export async function publicarCarrossel(urls, legenda) {
  const filhos = [];
  for (const u of urls) filhos.push(await criar({ image_url: u, is_carousel_item: 'true' }));
  const id = await criar({ media_type: 'CAROUSEL', children: filhos.join(','), caption: legenda });
  return publicarContainer(id);
}

export async function publicarReel(urlVideo, legenda, { capaUrl } = {}) {
  const params = { media_type: 'REELS', video_url: urlVideo, caption: legenda, share_to_feed: 'true' };
  if (capaUrl) params.cover_url = capaUrl;
  const id = await criar(params);
  await aguardarContainer(id);
  return publicarContainer(id);
}

export async function publicarStory(url) {
  const ehVideo = /\.(mp4|mov)$/i.test(url);
  const id = await criar(ehVideo ? { media_type: 'STORIES', video_url: url } : { media_type: 'STORIES', image_url: url });
  if (ehVideo) await aguardarContainer(id);
  return publicarContainer(id);
}

export async function linkDoPost(mediaId) {
  const { permalink } = await graph('GET', mediaId, { fields: 'permalink' });
  return permalink;
}

// ---- Comentarios ----
export async function postsRecentes(limite = 10) {
  const { data } = await graph('GET', `${cfg.igUserId}/media`, {
    fields: 'id,caption,timestamp,permalink,media_type', limit: String(limite),
  });
  return data || [];
}

export async function comentariosDo(mediaId) {
  const { data } = await graph('GET', `${mediaId}/comments`, {
    fields: 'id,text,username,timestamp,replies{username}', limit: '50',
  });
  return data || [];
}

export const responderComentario = (commentId, texto) =>
  graph('POST', `${commentId}/replies`, { message: texto }).then((r) => r.id);

export const esconderComentario = (commentId) => graph('POST', commentId, { hide: 'true' });

export async function minhaConta() {
  return graph('GET', cfg.igUserId, { fields: 'username,followers_count,media_count' });
}
