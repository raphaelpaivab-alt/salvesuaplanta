// LOCAL (no seu PC): monta os reels da fila em MP4, em docs/media/<id>/reel.mp4 (+ capa.jpg).
//   node src/reel.js            monta os que faltam
//   node src/reel.js --id X     (re)monta só um
// Cada cena: 1 a 3 cortes de video (ou foto com zoom) + texto da marca entrando; cortes secos; trilha leve no volume certo.
// Reel narrado (modo 'narrado'): src/reel-narrado.js. Narração sempre com a voz da Raissa (IDENTIDADE.md).
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { RAIZ, ler } from './config.js';
import { cenaReelHtml } from './modelo.js';
import { montarNarrado } from './reel-narrado.js';

const CHROME = [process.env.CHROME_PATH, 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/usr/bin/google-chrome']
  .filter(Boolean).find((p) => fs.existsSync(p));
const FPS = 30;
const ff = (args) => execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...args], { stdio: ['ignore', 'ignore', 'inherit'] });

function camada(html, destinoPng, tmp) {
  const arq = path.join(tmp, 'c.html');
  fs.writeFileSync(arq, html, 'utf8');
  execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
    '--default-background-color=00000000', '--virtual-time-budget=6000', '--window-size=1080,1920',
    `--screenshot=${destinoPng}`, 'file:///' + arq.replace(/\\/g, '/')], { stdio: 'ignore', timeout: 60000 });
}

// Fundo de um corte: video (recorte 9:16 do centro, ou do ponto "x" de 0 a 1) ou foto com zoom lento.
function corte(m, dur, i, tmp, k) {
  const saida = path.join(tmp, `b${i}_${k}.mp4`);
  const frames = Math.round(dur * FPS);
  if (m.video) {
    const arq = path.isAbsolute(m.video) ? m.video : path.join(RAIZ, m.video);
    const x = m.x ?? 0.5;
    // recorte 9:16 + leve zoom de 1.00 a 1.06 para o corte nao ficar parado mesmo com camera fixa
    ff(['-ss', String(m.ini || 0), '-t', String(dur + 0.2), '-i', arq, '-an', '-filter_complex',
      `[0]fps=${FPS},scale=1296:2304:force_original_aspect_ratio=increase,crop=1296:2304:x='(iw-ow)*${x}':y='(ih-oh)/2',` +
      `zoompan=z='1+0.06*on/${frames}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=1080x1920:fps=${FPS},setsar=1,format=yuv420p[v]`,
      '-map', '[v]', '-t', String(dur), '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', saida]);
  } else {
    const foto = path.isAbsolute(m.foto) ? m.foto : path.join(RAIZ, m.foto);
    const z = k % 2 === 0 ? `1+0.10*on/${frames}` : `1.10-0.10*on/${frames}`;
    ff(['-i', foto, '-filter_complex',
      `[0]scale=2376:4224:force_original_aspect_ratio=increase,crop=2376:4224,zoompan=z='${z}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=${frames}:s=1080x1920:fps=${FPS},setsar=1,format=yuv420p[v]`,
      '-map', '[v]', '-frames:v', String(frames), '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', saida]);
  }
  return saida;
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
    const midia = cena.midia || [{ foto: cena.foto }];
    const durCorte = dur / midia.length;
    const cortes = midia.map((m, k) => corte(m, durCorte, i, tmp, k));
    const png = path.join(tmp, `c${i}.png`);
    camada(cenaReelHtml(cena, i + 1, cenas.length), png, tmp);
    const saida = path.join(tmp, `c${i}.mp4`);
    // cortes secos dentro da cena + texto entrando (sobe 40px e aparece em 0,3 s) e ficando ate o fim
    const ent = cortes.flatMap((f) => ['-i', f]);
    const cat = cortes.map((_, k) => `[${k}:v]`).join('') + `concat=n=${cortes.length}:v=1:a=0[bg];`;
    const pi = cortes.length;
    ff([...ent, '-loop', '1', '-t', String(dur), '-i', png, '-filter_complex',
      cat + `[${pi}]format=rgba,fade=in:st=0:d=0.3:alpha=1[ov];` +
      `[bg][ov]overlay=x=0:y='if(lt(t,0.3),40*(1-t/0.3),0)':shortest=1,format=yuv420p[v]`,
      '-map', '[v]', '-r', String(FPS), '-t', String(dur), '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', saida]);
    partes.push({ arq: saida, dur });
  });
  // cenas emendadas com corte seco (ritmo de Reels); a trilha segura a continuidade
  const total = partes.reduce((s, p) => s + p.dur, 0);
  const lista = path.join(tmp, 'lista.txt');
  fs.writeFileSync(lista, partes.map((p) => `file '${p.arq.replace(/\\/g, '/')}'`).join('\n'));
  const trilha = path.join(RAIZ, post.reel.trilha || 'marca-arquivos/trilhas/trilha-leve.mp3');
  const destino = path.join(pasta, 'reel.mp4');
  ff(['-f', 'concat', '-safe', '0', '-i', lista, '-stream_loop', '-1', '-i', trilha, '-filter_complex',
    `[1:a]atrim=0:${total.toFixed(3)},afade=t=in:d=0.4,afade=t=out:st=${(total - 1.2).toFixed(3)}:d=1.2,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]`,
    '-map', '0:v', '-map', '[a]', '-c:v', 'libx264', '-profile:v', 'high', '-pix_fmt', 'yuv420p', '-preset', 'medium',
    '-crf', '19', '-maxrate', '8M', '-bufsize', '16M', '-r', String(FPS), '-c:a', 'aac', '-b:a', '160k', '-ac', '2',
    '-movflags', '+faststart', '-t', total.toFixed(3), destino]);
  // capa: quadro da 1a cena ja com o texto inteiro
  ff(['-ss', '1.0', '-i', destino, '-frames:v', '1', '-q:v', '2', path.join(pasta, 'capa.jpg')]);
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
    const r = post.reel?.modo === 'narrado' ? montarNarrado(post) : montarReel(post);
    post.video = r.video;
    post.capa = r.capa;
    n++;
    console.log(`✓ ${post.id}: ${r.segundos.toFixed(1)} s`);
  }
  fs.writeFileSync(path.join(RAIZ, 'conteudo/fila.json'), JSON.stringify(fila, null, 2) + '\n', 'utf8');
  console.log(`${n} reel(s) montado(s).`);
}
