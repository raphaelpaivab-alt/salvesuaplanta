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

const KEY = (process.env.TIKTOK_CLIENT_KEY || '').trim();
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

const args = process.argv.slice(2);
if (process.argv[1] && import.meta.url.endsWith(path.basename(process.argv[1]))) {
  if (!KEY) throw new Error('Falta TIKTOK_CLIENT_KEY no .env');
  if (args[0] === '--link') {
    console.log(`https://www.tiktok.com/v2/auth/authorize/?${form({ client_key: KEY, response_type: 'code', scope: 'user.info.basic,video.upload', redirect_uri: REDIRECT, state: 'salvesuaplanta' })}`);
  } else if (args[0] === '--codigo') {
    if (!SECRET) throw new Error('Falta TIKTOK_CLIENT_SECRET no .env');
    const t = await tokenNovo({ grant_type: 'authorization_code', code: decodeURIComponent(args[1]), redirect_uri: REDIRECT });
    console.log('✓ TikTok autorizado. Escopos:', t.scope);
  } else {
    const fila = ler('conteudo/fila.json', { posts: [] });
    const alvos = args[0] === '--enviar'
      ? fila.posts.filter((p) => p.id === args[1])
      : fila.posts.filter((p) => p.tipo === 'reel' && p.status === 'publicado' && !p.tiktok && p.video);
    for (const p of alvos) {
      const r = await enviarRascunho(path.join(RAIZ, 'docs', p.video));
      p.tiktok = { ...r, quando: new Date().toISOString() };
      console.log(`✓ ${p.id}: ${r.status}`);
    }
    gravar('conteudo/fila.json', fila);
    console.log(`${alvos.length} vídeo(s) enviado(s) ao TikTok como rascunho.`);
  }
}
