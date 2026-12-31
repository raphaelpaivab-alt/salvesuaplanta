// LOCAL (no seu PC): transforma os slides da fila em JPG, em docs/media/<id>/.
//   node src/render.js            renderiza o que falta
//   node src/render.js --id X     (re)renderiza so um post
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { RAIZ, ler } from './config.js';
import { slideHtml } from './modelo.js';

const CHROMES = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/usr/bin/google-chrome',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].filter(Boolean);
const CHROME = CHROMES.find((p) => fs.existsSync(p));

function fotografar(html, destinoJpg, largura, altura) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'slide-'));
  const arqHtml = path.join(tmp, 's.html');
  const arqPng = path.join(tmp, 's.png');
  fs.writeFileSync(arqHtml, html, 'utf8');
  execFileSync(CHROME, [
    '--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
    '--virtual-time-budget=6000', `--window-size=${largura},${altura}`,
    `--screenshot=${arqPng}`, 'file:///' + arqHtml.replace(/\\/g, '/'),
  ], { stdio: 'ignore', timeout: 60000 });
  // Instagram exige JPEG
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', arqPng, '-q:v', '2', destinoJpg]);
  fs.rmSync(tmp, { recursive: true, force: true });
}

export function renderizarPost(post, { forcar = false } = {}) {
  if (!['carrossel', 'foto', 'story'].includes(post.tipo) || !post.slides?.length) return [];
  const pasta = path.join(RAIZ, 'docs', 'media', post.id);
  fs.mkdirSync(pasta, { recursive: true });
  const formato = post.tipo === 'story' ? 'story' : 'carrossel';
  const [w, h] = formato === 'story' ? [1080, 1920] : [1080, 1350];
  const arquivos = [];
  post.slides.forEach((s, i) => {
    const nome = `${String(i + 1).padStart(2, '0')}.jpg`;
    const destino = path.join(pasta, nome);
    if (forcar || !fs.existsSync(destino)) {
      fotografar(slideHtml(s, i + 1, post.slides.length, formato), destino, w, h);
    }
    arquivos.push(`media/${post.id}/${nome}`);
  });
  return arquivos;
}

{
  if (!CHROME) throw new Error('Chrome/Edge nao encontrado. Defina CHROME_PATH.');
  const so = process.argv.includes('--id') ? process.argv[process.argv.indexOf('--id') + 1] : null;
  const fila = ler('conteudo/fila.json', { posts: [] });
  let n = 0;
  for (const post of fila.posts) {
    if (so && post.id !== so) continue;
    if (post.status === 'publicado') continue;
    const arqs = renderizarPost(post, { forcar: Boolean(so) });
    if (arqs.length) {
      post.midias = arqs;
      n++;
      console.log(`✓ ${post.id}: ${arqs.length} imagem(ns)`);
    }
  }
  fs.writeFileSync(path.join(RAIZ, 'conteudo/fila.json'), JSON.stringify(fila, null, 2) + '\n', 'utf8');
  console.log(`${n} post(s) renderizado(s).`);
}
