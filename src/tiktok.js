// TikTok: envia os reels já publicados no Instagram como RASCUNHO para a caixa de entrada do TikTok
// (Content Posting API, "Upload to TikTok"). Você abre o TikTok e toca em publicar.
//   node src/tiktok.js --link            link para autorizar o app (uma vez)
//   node src/tiktok.js --codigo <code>   troca o código da página de retorno pelo token (fica em tiktok-token.json, fora do git)
//   node src/tiktok.js --enviar <id>     envia um reel da fila
//   node src/tiktok.js                   envia os reels publicados no Instagram que ainda não foram ao TikTok
// Chaves no .env: TIKTOK_CLIENT_KEY e TIKTOK_CLIENT_SECRET (do portal developers.tiktok.com).
import fs from 'node:fs';
import path from 'node:path';
import { RAIZ, ler, gravar } from './config.js';

const KEY = (process.env.TIKTOK_CLIENT_KEY || 'sbawa1ukz2wkpsjp8a').trim(); // chave pública do app (Sandbox)
const SECRET = (process.env.TIKTOK_CLIENT_SECRET || '').trim();
const REDIRECT = 'https://raphaelpaivab-alt.github.io/salvesuaplanta/tiktok.html';
const API = 'https://open.tiktokapis.com/v2';
const ARQ_TOKEN = path.join(RAIZ, 'tiktok-token.json');

const form = (o) => new URLSearchParams(o).toString();

async function tokenNovo(campos) {
  const r = await fetch(`${API}/oauth/token/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: form({ client_key: KEY, client_secret: SECRET, ...campos }),
  });
  const j = await r.json();
  if (!j.access_token) throw new Error('TikTok recusou o token: ' + (j.error_description || j.error || JSON.stringify(j)));
  const t = { ...j, expira_em: Date.now() + (j.expires_in - 300) * 1000 };
  fs.writeFileSync(ARQ_TOKEN, JSON.stringify(t, null, 2));
  return t;
}

async function token() {
  if (process.env.TIKTOK_REFRESH_TOKEN && !fs.existsSync(ARQ_TOKEN))
    return tokenNovo({ grant_type: 'refresh_token', refresh_token: process.env.TIKTOK_REFRESH_TOKEN });
  if (!fs.existsSync(ARQ_TOKEN)) throw new Error('Falta autorizar: node src/tiktok.js --link');
  const t = JSON.parse(fs.readFileSync(ARQ_TOKEN, 'utf8'));
  if (Date.now() < t.expira_em) return t;
  return tokenNovo({ grant_type: 'refresh_token', refresh_token: t.refresh_token });
}

async function api(caminho, corpo, t) {
  const r = await fetch(`${API}${caminho}`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${t.access_token}`, 'Content-Type': 'application/json; charset=UTF-8' },
    body: JSON.stringify(corpo),
  });
  const j = await r.json();
  if (j.error?.code && j.error.code !== 'ok') throw new Error(`${caminho}: ${j.error.code} ${j.error.message}`);
  return j.data;
}

export async function enviarRascunho(arquivo) {
  const t = await token();
  const buf = fs.readFileSync(arquivo);
  const tam = buf.length;
  // até 64 MB vai num pedaço só
  const d = await api('/post/publish/inbox/video/init/', {
    source_info: { source: 'FILE_UPLOAD', video_size: tam, chunk_size: tam, total_chunk_count: 1 },
  }, t);
  const up = await fetch(d.upload_url, {
    method: 'PUT',
    headers: { 'Content-Type': 'video/mp4', 'Content-Length': String(tam), 'Content-Range': `bytes 0-${tam - 1}/${tam}` },
    body: buf,
  });
  if (!up.ok) throw new Error(`upload recusado: ${up.status} ${await up.text()}`);
  let st = {};
  for (let i = 0; i < 20; i++) {
    await new Promise((r) => setTimeout(r, 3000));
    st = await api('/post/publish/status/fetch/', { publish_id: d.publish_id }, t);
    if (/SEND_TO_USER_INBOX|PUBLISH_COMPLETE|FAILED/.test(st.status)) break;
  }
  if (st.status === 'FAILED') throw new Error('TikTok falhou: ' + st.fail_reason);
  return { publish_id: d.publish_id, status: st.status };
}

// Publicação direta no perfil (escopo video.publish). Enquanto o app não for aprovado pelo TikTok,
// só aceita privacidade SELF_ONLY (post privado). Depois da aprovação, sai público.
export async function publicarDireto(arquivo, legenda) {
  const t = await token();
  const info = await api('/post/publish/creator_info/query/', {}, t);
  const opcoes = info.privacy_level_options || [];
  const privacidade = opcoes.includes('PUBLIC_TO_EVERYONE') ? 'PUBLIC_TO_EVERYONE' : 'SELF_ONLY';
  const buf = fs.readFileSync(arquivo);
  const tam = buf.length;
  const d = await api('/post/publish/video/init/', {
    post_info: {
      title: legenda.slice(0, 2200), privacy_level: privacidade,
      disable_duet: false, disable_comment: false, disable_stitch: false, video_cover_timestamp_ms: 1000,
    },
    source_info: { source: 'FILE_UPLOAD', video_size: tam, chunk_size: tam, total_chunk_count: 1 },
  }, t);
  const up = await fetch(d.upload_url, {
    method: 'PUT',
    headers: { 'Content-Type': 'video/mp4', 'Content-Length': String(tam), 'Content-Range': `bytes 0-${tam - 1}/${tam}` },
    body: buf,
  });
  if (!up.ok) throw new Error(`upload recusado: ${up.status} ${await up.text()}`);
  let st = {};
  for (let i = 0; i < 40; i++) {
    await new Promise((r) => setTimeout(r, 3000));
    st = await api('/post/publish/status/fetch/', { publish_id: d.publish_id }, t);
    if (/PUBLISH_COMPLETE|FAILED/.test(st.status)) break;
  }
  if (st.status === 'FAILED') throw new Error('TikTok falhou: ' + st.fail_reason);
  return { publish_id: d.publish_id, status: st.status, privacidade, modo: 'direto' };
}

// Carrossel: o TikTok busca as fotos no nosso site (domínio verificado) e monta um post de fotos.
// Rascunho (MEDIA_UPLOAD) ou direto (DIRECT_POST). As fotos precisam ser JPG/WEBP.
const SITE = (process.env.MIDIA_URL_BASE || 'https://raphaelpaivab-alt.github.io/salvesuaplanta').replace(/\/+$/, '');
export async function enviarFotos(p, direto = false) {
  const t = await token();
  const fotos = (p.midias || []).slice(0, 35).map((m) => `${SITE}/${m}`);
  if (!fotos.length) throw new Error('carrossel sem fotos');
  const titulo = (p.slides?.[0]?.titulo || '').replace(/\*\*/g, '').slice(0, 90);
  const post_info = { title: titulo, description: legendaDe(p).slice(0, 4000), auto_add_music: true };
  if (direto) {
    const info = await api('/post/publish/creator_info/query/', {}, t);
    const op = info.privacy_level_options || [];
    Object.assign(post_info, { privacy_level: op.includes('PUBLIC_TO_EVERYONE') ? 'PUBLIC_TO_EVERYONE' : 'SELF_ONLY', disable_comment: false });
  }
  const d = await api('/post/publish/content/init/', {
    post_info,
    source_info: { source: 'PULL_FROM_URL', photo_cover_index: 0, photo_images: fotos },
    post_mode: direto ? 'DIRECT_POST' : 'MEDIA_UPLOAD',
    media_type: 'PHOTO',
  }, t);
  let st = {};
  for (let i = 0; i < 30; i++) {
    await new Promise((r) => setTimeout(r, 3000));
    st = await api('/post/publish/status/fetch/', { publish_id: d.publish_id }, t);
    if (/SEND_TO_USER_INBOX|PUBLISH_COMPLETE|FAILED/.test(st.status)) break;
  }
  if (st.status === 'FAILED') throw new Error('TikTok falhou: ' + st.fail_reason);
  return { publish_id: d.publish_id, status: st.status, modo: direto ? 'direto' : 'rascunho', tipo: 'fotos' };
}

const legendaDe = (p) => [p.legenda, (p.hashtags || []).join(' ')].filter(Boolean).join('\n\n');

const args = process.argv.slice(2);
if (process.argv[1] && import.meta.url.endsWith(path.basename(process.argv[1]))) {
  if (!KEY) throw new Error('Falta TIKTOK_CLIENT_KEY no .env');
  if (args[0] === '--link') {
    console.log(`https://www.tiktok.com/v2/auth/authorize/?${form({ client_key: KEY, response_type: 'code', scope: 'user.info.basic,video.upload,video.publish', redirect_uri: REDIRECT, state: 'salvesuaplanta' })}`);
  } else if (args[0] === '--codigo') {
    if (!SECRET) throw new Error('Falta TIKTOK_CLIENT_SECRET no .env');
    const t = await tokenNovo({ grant_type: 'authorization_code', code: decodeURIComponent(args[1]), redirect_uri: REDIRECT });
    console.log('✓ TikTok autorizado. Escopos:', t.scope);
  } else {
    const fila = ler('conteudo/fila.json', { posts: [] });
    // --direto: publica no perfil; sem ele, manda como rascunho
    const direto = args.includes('--direto') || (process.env.TIKTOK_MODO || '').trim() === 'direto';
    const id = args.find((a, i) => args[i - 1] === '--enviar');
    const alvos = id
      ? fila.posts.filter((p) => p.id === id)
      : fila.posts.filter((p) => p.status === 'publicado' && !p.tiktok &&
          ((p.tipo === 'reel' && p.video) || (p.tipo === 'carrossel' && p.midias?.length)));
    for (const p of alvos) {
      try {
        let r;
        if (p.tipo === 'carrossel') r = await enviarFotos(p, direto);
        else {
          const arq = path.join(RAIZ, 'docs', p.video);
          r = direto ? await publicarDireto(arq, legendaDe(p)) : await enviarRascunho(arq);
        }
        p.tiktok = { ...r, quando: new Date().toISOString() };
        console.log(`✓ ${p.id}: ${r.status}`);
      } catch (e) {
        console.log(`✗ ${p.id}: ${e.message}`);
        process.exitCode = 1;
      }
    }
    gravar('conteudo/fila.json', fila);
    console.log(`${alvos.length} vídeo(s) enviado(s) ao TikTok como rascunho.`);
    // confere o acesso mesmo sem vídeo novo, e registra (sem nenhuma chave) para dar para acompanhar
    const onde = process.env.GITHUB_ACTIONS ? 'nuvem' : 'pc';
    let estado = { ok: true, onde };
    try { await token(); } catch (e) { estado = { ok: false, onde, erro: e.message }; process.exitCode = 1; }
    const antes = ler('conteudo/tiktok.json', {});
    if (antes.ok !== estado.ok || antes.erro !== estado.erro || antes.onde !== onde)
      gravar('conteudo/tiktok.json', { ...estado, desde: new Date().toISOString() });
    console.log(estado.ok ? '✓ acesso ao TikTok ok' : `✗ acesso ao TikTok: ${estado.erro}`);
  }
}
