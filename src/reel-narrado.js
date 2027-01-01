// Reel NARRADO (estilo dos reels salvos que mais engajaram, jan/2027): uma imagem quente por cena com zoom lento,
// narração da Raissa (VoiceStudio), legenda amarela acompanhando a fala e o nome da planta numa pílula no alto.
// Abertura e final com título em pílulas (creme + verde), sem legenda por cima.
// Entrada: post.reel = { modo: 'narrado', voz: 'marca-arquivos/voz/<x>', trilha, cenas: [{ fotos: [...], pilula?, titulo? }] }
// Uma cena por fala do roteiro da voz (voz.json do voz-studio.mjs), na mesma ordem.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { RAIZ } from './config.js';

const marca = JSON.parse(fs.readFileSync(path.join(RAIZ, 'marca.json'), 'utf8'));
const c = marca.cores;
const FPS = 30;
const CHROME = [process.env.CHROME_PATH, 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/usr/bin/google-chrome']
  .filter(Boolean).find((p) => fs.existsSync(p));
const ff = (args) => execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...args], { stdio: ['ignore', 'ignore', 'inherit'] });
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const abs = (f) => (path.isAbsolute(f) ? f : path.join(RAIZ, f));

function png(html, destino, tmp) {
  const arq = path.join(tmp, 'c.html');
  fs.writeFileSync(arq, html, 'utf8');
  execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
    '--default-background-color=00000000', '--virtual-time-budget=6000', '--window-size=1080,1920',
    `--screenshot=${destino}`, 'file:///' + arq.replace(/\\/g, '/')], { stdio: 'ignore', timeout: 60000 });
}

const base = (corpo) => `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=${marca.fontes.titulo}:opsz,wght@9..144,800&family=Montserrat:wght@800&display=block" rel="stylesheet">
<style>*{margin:0;padding:0;box-sizing:border-box}html,body{width:1080px;height:1920px;overflow:hidden;background:transparent}
body{position:relative;font-family:'Montserrat',sans-serif}
.pilulas{position:absolute;left:0;right:0;display:flex;flex-direction:column;align-items:center;gap:18px}
.p{font-family:'${marca.fontes.titulo}',serif;font-weight:800;border-radius:999px;padding:14px 46px 20px;line-height:1.05;text-align:center;box-shadow:0 8px 30px rgba(0,0,0,.28)}
.p.claro{background:${c.fundo};color:${c.escuro}}.p.escuro{background:${c.escuro};color:${c.fundo}}
.leg{position:absolute;left:70px;right:150px;top:1130px;text-align:center;font-size:70px;line-height:1.16;color:#FFE14D;
  -webkit-text-stroke:11px ${c.escuro};paint-order:stroke fill;text-shadow:0 4px 18px rgba(0,0,0,.35)}
.marca{position:absolute;left:0;right:0;top:940px;text-align:center;font-size:40px;color:rgba(255,255,255,.34)}
</style></head><body>${corpo}</body></html>`;

// pílulas: lista de [texto, 'claro'|'escuro', tamanho]
const pilulas = (lista, topo) => `<div class="pilulas" style="top:${topo}px">${lista
  .map(([t, tom, tam]) => `<div class="p ${tom}" style="font-size:${tam}px">${esc(t)}</div>`).join('')}</div>`;

// legenda em blocos de até 4 palavras, quebrando também depois de ":" e ","
function blocos(palavras) {
  const out = [];
  let cur = [];
  palavras.forEach((w, i) => {
    cur.push(w);
    const fimFrase = /[:,.?!]$/.test(w.p);
    if (cur.length >= 4 || fimFrase || i === palavras.length - 1) { out.push(cur); cur = []; }
  });
  // palavra sozinha no fim da fala vai junto com o bloco anterior
  if (out.length > 1 && out[out.length - 1].length === 1) out[out.length - 2].push(...out.pop());
  return out;
}

export function montarNarrado(post) {
  if (!CHROME) throw new Error('Chrome/Edge nao encontrado.');
  const r = post.reel;
  const vozDir = abs(r.voz);
  const voz = JSON.parse(fs.readFileSync(path.join(vozDir, 'voz.json'), 'utf8'));
  // texto da legenda: as palavras do roteiro (com pontuação), quando batem uma a uma com as da voz
  const rot = fs.existsSync(path.join(vozDir, 'roteiro.json')) ? JSON.parse(fs.readFileSync(path.join(vozDir, 'roteiro.json'), 'utf8')) : null;
  voz.forEach((f, i) => {
    const tk = rot?.falas?.[i]?.texto.split(' ');
    if (tk && tk.length === f.palavras.length) f.palavras = f.palavras.map((w, k) => ({ ...w, p: tk[k] }));
  });
  if (voz.length !== r.cenas.length) throw new Error(`${post.id}: ${voz.length} falas e ${r.cenas.length} cenas`);
  const pasta = path.join(RAIZ, 'docs', 'media', post.id);
  fs.mkdirSync(pasta, { recursive: true });
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'narr-'));
  const partes = [];
  let total = 0;

  r.cenas.forEach((cena, i) => {
    const fala = voz[i];
    const dur = fala.dur;
    const fotos = cena.fotos;
    // fundo: fotos com tom quente e zoom lento, cortes secos dentro da cena
    const cortes = fotos.map((f, k) => {
      const d = dur / fotos.length;
      const frames = Math.round(d * FPS) + 2;
      const saida = path.join(tmp, `b${i}_${k}.mp4`);
      const z = (i + k) % 2 === 0 ? `1+0.12*on/${frames}` : `1.12-0.12*on/${frames}`;
      ff(['-i', abs(f), '-filter_complex',
        `[0]scale=2160:3840:force_original_aspect_ratio=increase,crop=2160:3840,` +
        `zoompan=z='${z}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=${frames}:s=1080x1920:fps=${FPS},` +
        `colortemperature=temperature=4700,eq=saturation=1.1:contrast=1.04:brightness=0.01,vignette=PI/5,setsar=1,format=yuv420p[v]`,
        '-map', '[v]', '-frames:v', String(Math.round(d * FPS)), '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', saida]);
      return saida;
    });

    // camadas: fixa (pílula ou título + assinatura) e legendas com tempo
    const fixa = path.join(tmp, `f${i}.png`);
    let corpo = `<div class="marca">@salvesuaplanta</div>`;
    if (cena.titulo) corpo += pilulas(cena.titulo, cena.titulo_topo ?? 700);
    if (cena.pilula) corpo += pilulas([[cena.pilula, 'claro', 80]], 290);
    png(base(corpo), fixa, tmp);
    const legs = [];
    if (!cena.titulo) {
      const bl = blocos(fala.palavras);
      bl.forEach((b, k) => {
        const arq = path.join(tmp, `l${i}_${k}.png`);
        png(base(`<div class="leg">${esc(b.map((w) => w.p).join(' '))}</div>`), arq, tmp);
        const ini = k === 0 ? 0 : b[0].ini;
        const fim = k === bl.length - 1 ? dur : bl[k + 1][0].ini;
        legs.push({ arq, ini, fim });
      });
    }
    const saida = path.join(tmp, `c${i}.mp4`);
    const ent = [...cortes.flatMap((f) => ['-i', f]), '-loop', '1', '-t', String(dur), '-i', fixa,
      ...legs.flatMap((l) => ['-loop', '1', '-t', String(dur), '-i', l.arq])];
    let fc = cortes.map((_, k) => `[${k}:v]`).join('') + `concat=n=${cortes.length}:v=1:a=0[bg];`;
    const fi = cortes.length;
    // título entra subindo; pílula e legenda aparecem
    fc += `[${fi}]format=rgba,fade=in:st=0:d=0.25:alpha=1[fx];[bg][fx]overlay=x=0:y='if(lt(t,0.3),30*(1-t/0.3),0)'[v0];`;
    let ult = 'v0';
    legs.forEach((l, k) => {
      fc += `[${fi + 1 + k}]format=rgba[lg${k}];[${ult}][lg${k}]overlay=0:0:enable='between(t,${l.ini.toFixed(2)},${(l.fim - 0.01).toFixed(2)})'[v${k + 1}];`;
      ult = `v${k + 1}`;
    });
    fc += `[${ult}]format=yuv420p[v]`;
    ff([...ent, '-filter_complex', fc, '-map', '[v]', '-r', String(FPS), '-t', String(dur),
      '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', saida]);
    partes.push(saida);
    total += dur;
  });

  // voz: as falas em sequência (cada arquivo já traz o respiro); trilha baixinha por baixo
  const listaV = path.join(tmp, 'v.txt');
  fs.writeFileSync(listaV, partes.map((p) => `file '${p.replace(/\\/g, '/')}'`).join('\n'));
  const listaA = path.join(tmp, 'a.txt');
  fs.writeFileSync(listaA, voz.map((f) => `file '${path.join(vozDir, f.arquivo).replace(/\\/g, '/')}'`).join('\n'));
  const vozWav = path.join(tmp, 'voz.wav');
  ff(['-f', 'concat', '-safe', '0', '-i', listaA, '-ar', '48000', '-ac', '2', vozWav]);
  const trilha = abs(r.trilha || 'marca-arquivos/trilhas/trilha-leve.mp3');
  const destino = path.join(pasta, 'reel.mp4');
  ff(['-f', 'concat', '-safe', '0', '-i', listaV, '-i', vozWav, '-stream_loop', '-1', '-i', trilha, '-filter_complex',
    `[2:a]atrim=0:${total.toFixed(3)},volume=0.11,afade=t=in:d=0.5,afade=t=out:st=${(total - 1).toFixed(3)}:d=1,aresample=48000[m];` +
    `[1:a][m]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]`,
    '-map', '0:v', '-map', '[a]', '-c:v', 'libx264', '-profile:v', 'high', '-pix_fmt', 'yuv420p', '-preset', 'medium',
    '-crf', '19', '-maxrate', '8M', '-bufsize', '16M', '-r', String(FPS), '-c:a', 'aac', '-b:a', '160k', '-ac', '2',
    '-movflags', '+faststart', '-t', total.toFixed(3), destino]);
  ff(['-ss', '1.0', '-i', destino, '-frames:v', '1', '-q:v', '2', path.join(pasta, 'capa.jpg')]);
  fs.rmSync(tmp, { recursive: true, force: true });
  return { video: `media/${post.id}/reel.mp4`, capa: `media/${post.id}/capa.jpg`, segundos: total };
}
