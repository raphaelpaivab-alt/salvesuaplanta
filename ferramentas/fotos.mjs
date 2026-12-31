// Busca fotos verticais gratuitas no Pexels e no Pixabay (as duas licenças permitem uso comercial sem crédito).
//   node ferramentas/fotos.mjs --listar "zz plant" --out cand/zz      -> folha de capas numerada (Pexels primeiro)
//   node ferramentas/fotos.mjs --baixar cand/zz 3 --para marca-arquivos/fotos/zamioculca.jpg [--tamanho 1188x2112]
// Chaves: PEXELS_API_KEY e/ou PIXABAY_API_KEY no .env deste projeto (ou no da Máquina de Criativos).
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

function chave(nome) {
  if (process.env[nome]) return process.env[nome];
  for (const f of ['.env', path.join(os.homedir(), 'maquina-de-criativos', '.env')]) {
    if (!fs.existsSync(f)) continue;
    const m = fs.readFileSync(f, 'utf8').match(new RegExp(`^${nome}[^\\S\\n]*=[^\\S\\n]*(\\S+)`, 'm'));
    if (m) return m[1];
  }
  return null;
}
const a = process.argv.slice(2);
const val = (k) => (a.includes(k) ? a[a.indexOf(k) + 1] : null);

async function pexels(q, n) {
  const k = chave('PEXELS_API_KEY');
  if (!k) return [];
  const r = await fetch(`https://api.pexels.com/v1/search?query=${encodeURIComponent(q)}&orientation=portrait&per_page=${n}`, { headers: { Authorization: k } });
  if (!r.ok) { console.error('Pexels respondeu', r.status); return []; }
  return ((await r.json()).photos || []).map((p) => ({ banco: 'pexels', miniatura: p.src.medium, grande: p.src.original }));
}
async function pixabay(q, n) {
  const k = chave('PIXABAY_API_KEY');
  if (!k) return [];
  const r = await fetch(`https://pixabay.com/api/?key=${k}&q=${encodeURIComponent(q)}&image_type=photo&orientation=vertical&safesearch=true&per_page=${n}&min_width=1080`);
  if (!r.ok) { console.error('Pixabay respondeu', r.status); return []; }
  return ((await r.json()).hits || []).map((h) => ({ banco: 'pixabay', miniatura: h.webformatURL, grande: h.largeImageURL }));
}

if (a[0] === '--teste') {
  console.log('Pexels:', chave('PEXELS_API_KEY') ? `${(await pexels('plant', 3)).length} fotos` : 'sem chave');
  console.log('Pixabay:', chave('PIXABAY_API_KEY') ? `${(await pixabay('plant', 3)).length} fotos` : 'sem chave');
} else if (a[0] === '--listar') {
  const q = a[1], out = val('--out');
  fs.mkdirSync(out, { recursive: true });
  const px = await pexels(q, 12);
  const hits = [...px, ...(await pixabay(q, px.length ? 4 : 12))].slice(0, 16);
  if (!hits.length) { console.log('nenhuma foto (confira as chaves no .env)'); process.exit(0); }
  fs.writeFileSync(path.join(out, 'hits.json'), JSON.stringify(hits, null, 1));
  const thumbs = [];
  for (const [i, h] of hits.entries()) {
    const f = path.join(out, `${i}.jpg`);
    fs.writeFileSync(f, Buffer.from(await (await fetch(h.miniatura)).arrayBuffer()));
    thumbs.push(f);
  }
  const ins = thumbs.flatMap((t) => ['-i', t]);
  const fil = thumbs.map((_, i) => `[${i}]scale=300:450:force_original_aspect_ratio=increase,crop=300:450,drawtext=text='${i}':x=10:y=10:fontsize=48:fontcolor=white:box=1:boxcolor=black@0.6[t${i}]`).join(';');
  const n = thumbs.length;
  const lay = Array.from({ length: n }, (_, i) => `${(i % 4) * 300}_${Math.floor(i / 4) * 450}`).join('|');
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...ins, '-filter_complex', `${fil};${thumbs.map((_, i) => `[t${i}]`).join('')}xstack=inputs=${n}:layout=${lay}:fill=black`, path.join(out, 'folha.jpg')]);
  console.log(`${n} fotos (${px.length} do Pexels) -> ${path.join(out, 'folha.jpg')}`);
} else if (a[0] === '--baixar') {
  const hits = JSON.parse(fs.readFileSync(path.join(a[1], 'hits.json'), 'utf8'));
  const h = hits[Number(a[2])];
  const para = val('--para');
  const [W, H] = (val('--tamanho') || '1080x1350').split('x');
  fs.mkdirSync(path.dirname(para), { recursive: true });
  const tmp = para + '.orig';
  fs.writeFileSync(tmp, Buffer.from(await (await fetch(h.grande)).arrayBuffer()));
  // recorta no tamanho e sai sem metadados
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', tmp, '-vf', `scale=${W}:${H}:force_original_aspect_ratio=increase,crop=${W}:${H}`, '-map_metadata', '-1', '-q:v', '3', para]);
  fs.rmSync(tmp);
  console.log('ok', para);
}
