// LOCAL (no seu PC): monta os reels da fila em MP4, em docs/media/<id>/reel.mp4 (+ capa.jpg).
//   node src/reel.js            monta os que faltam
//   node src/reel.js --id X     (re)monta só um
// Cada cena: foto com zoom lento + texto da marca; transição suave; trilha leve no volume certo.
// Regra da marca: sem narração. Se um dia tiver narração, a voz é sempre a da Raissa (IDENTIDADE.md).
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { RAIZ, ler } from './config.js';
import { cenaReelHtml } from './modelo.js';

const CHROME = [process.env.CHROME_PATH, 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/usr/bin/google-chrome']
  .filter(Boolean).find((p) => fs.existsSync(p));
const FPS = 30;
const TRANS = 0.35; // segundos de transição entre cenas
const ff = (args) => execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...args], { stdio: ['ignore', 'ignore', 'inherit'] });

function camada(html, destinoPng, tmp) {
  const arq = path.join(tmp, 'c.html');
  fs.writeFileSync(arq, html, 'utf8');
  execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
    '--default-background-color=00000000', '--virtual-time-budget=6000', '--window-size=1080,1920',
    `--screenshot=${destinoPng}`, 'file:///' + arq.replace(/\\/g, '/')], { stdio: 'ignore', timeout: 60000 });
}

export function montarReel(post) {
  const cenas = post.reel?.cenas || [];
  if (!cenas.length) throw new Error(`${post.id}: reel sem cenas`);
  const pasta = path.join(RAIZ, 'docs', 'media', post.id);
  fs.mkdirSync(pasta, { recursive: true });
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'reel-'));
  const partes = [];
  cenas.forEach((cena, i) => {
    const dur = cena.dur || 3;
    const frames = Math.round(dur * FPS);
    const png = path.join(tmp, `c${i}.png`);
    camada(cenaReelHtml(cena, i + 1, cenas.length), png, tmp);
    const foto = path.isAbsolute(cena.foto) ? cena.foto : path.join(RAIZ, cena.foto);
    // zoom lento (entrando nas cenas pares, saindo nas ímpares), para a cena não ficar parada
    const z = i % 2 === 0 ? `1+0.08*on/${frames}` : `1.08-0.08*on/${frames}`;
    const saida = path.join(tmp, `c${i}.mp4`);
    ff(['-i', foto, '-loop', '1', '-t', String(dur), '-i', png, '-filter_complex',
      `[0]scale=2376:4224,zoompan=z='${z}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=${frames}:s=1080x1920:fps=${FPS},setsar=1[bg];` +
      `[1]format=rgba,fade=in:st=0.1:d=0.4:alpha=1[ov];[bg][ov]overlay=0:0:shortest=1,format=yuv420p[v]`,
      '-map', '[v]', '-r', String(FPS), '-t', String(dur), '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', saida]);
    partes.push({ arq: saida, dur });
  });
  // junta com transição suave
  const total = partes.reduce((s, p) => s + p.dur, 0) - TRANS * (partes.length - 1);
  let fil = '', ant = '[0:v]', acum = 0;
  partes.slice(1).forEach((p, k) => {
    acum += partes[k].dur - TRANS;
    const out = k === partes.length - 2 ? '[v]' : `[x${k}]`;
    fil += `${ant}[${k + 1}:v]xfade=transition=fade:duration=${TRANS}:offset=${acum.toFixed(3)}${out};`;
    ant = out;
  });
  const trilha = path.join(RAIZ, post.reel.trilha || 'marca-arquivos/trilhas/trilha-leve.mp3');
  const ai = partes.length;
  fil += `[${ai}:a]atrim=0:${total.toFixed(3)},afade=t=in:d=0.6,afade=t=out:st=${(total - 1.5).toFixed(3)}:d=1.5,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]`;
  const destino = path.join(pasta, 'reel.mp4');
  ff([...partes.flatMap((p) => ['-i', p.arq]), '-stream_loop', '-1', '-i', trilha, '-filter_complex', fil,
    '-map', '[v]', '-map', '[a]', '-c:v', 'libx264', '-profile:v', 'high', '-pix_fmt', 'yuv420p', '-preset', 'medium',
    '-crf', '19', '-maxrate', '8M', '-bufsize', '16M', '-r', String(FPS), '-c:a', 'aac', '-b:a', '160k', '-ac', '2',
    '-movflags', '+faststart', '-t', total.toFixed(3), destino]);
  // capa: um quadro da 1ª cena, já com o texto
  ff(['-ss', '1.2', '-i', destino, '-frames:v', '1', '-q:v', '2', path.join(pasta, 'capa.jpg')]);
  fs.rmSync(tmp, { recursive: true, force: true });
  return { video: `media/${post.id}/reel.mp4`, capa: `media/${post.id}/capa.jpg`, segundos: total };
}

{
  if (!CHROME) throw new Error('Chrome/Edge nao encontrado. Defina CHROME_PATH.');
  const so = process.argv.includes('--id') ? process.argv[process.argv.indexOf('--id') + 1] : null;
  const fila = ler('conteudo/fila.json', { posts: [] });
  let n = 0;
  for (const post of fila.posts) {
    if (post.tipo !== 'reel' || post.status === 'publicado') continue;
    if (so ? post.id !== so : post.video && fs.existsSync(path.join(RAIZ, 'docs', post.video))) continue;
    const r = montarReel(post);
    post.video = r.video;
    post.capa = r.capa;
    n++;
    console.log(`✓ ${post.id}: ${r.segundos.toFixed(1)} s`);
  }
  fs.writeFileSync(path.join(RAIZ, 'conteudo/fila.json'), JSON.stringify(fila, null, 2) + '\n', 'utf8');
  console.log(`${n} reel(s) montado(s).`);
}
