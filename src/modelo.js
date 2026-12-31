// Modelo visual dos slides (carrossel 1080x1350 e story 1080x1920).
// Cada slide vira um HTML, que o Chrome transforma em imagem.
import fs from 'node:fs';
import path from 'node:path';
import { RAIZ } from './config.js';

const marca = JSON.parse(fs.readFileSync(path.join(RAIZ, 'marca.json'), 'utf8'));
const c = marca.cores;

const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// **palavra** vira destaque colorido
const rico = (s = '') => esc(s).replace(/\*\*(.+?)\*\*/g, '<mark>$1</mark>').replace(/\n/g, '<br>');

// foto: caminho relativo ao projeto (ex.: marca-arquivos/fotos/x.jpg) ou URL https
const fotoUrl = (f) => (/^https?:/i.test(f) ? f : 'file:///' + (path.isAbsolute(f) ? f : path.join(RAIZ, f)).replace(/\\/g, '/'));
const fundoFoto = (f) =>
  `<div style="position:absolute;inset:0;background:url('${fotoUrl(f)}') center/cover"></div>
   <div style="position:absolute;inset:0;background:linear-gradient(180deg,${c.escuro}55 0%,${c.escuro}B3 45%,${c.escuro}F2 100%)"></div>`;
// selo da serie (IDENTIDADE.md), em pilula no topo
const selo = (s, claro = true) =>
  s ? `<div style="align-self:flex-start;position:relative;padding:14px 30px;border-radius:40px;font-size:30px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;background:${claro ? c.destaque : c.escuro};color:#fff">${esc(s)}</div>` : '';

function base(conteudo, { largura, altura, fundo = c.fundo, corTexto = c.texto }) {
  return `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=${marca.fontes.titulo}:opsz,wght@9..144,600;9..144,800&family=${marca.fontes.texto}:wght@400;600&display=block" rel="stylesheet">
<style>
  *{margin:0;padding:0;box-sizing:border-box}
  html,body{width:${largura}px;height:${altura}px;overflow:hidden}
  body>*{position:relative}
  body{background:${fundo};color:${corTexto};font-family:'${marca.fontes.texto}',sans-serif;
       display:flex;flex-direction:column;padding:96px 88px;position:relative}
  h1,h2{font-family:'${marca.fontes.titulo}',serif;line-height:1.08;letter-spacing:0;word-spacing:0.08em}
  mark{background:none;color:${c.destaque}}
  .rodape{position:absolute;left:88px;right:88px;bottom:64px;display:flex;justify-content:space-between;
          font-size:28px;font-weight:600;opacity:.75}
  .folha{position:absolute;right:-60px;top:-60px;width:360px;height:360px;border-radius:0 100% 0 100%;
         background:${c.folha};opacity:.18;transform:rotate(12deg)}
  .chamada{font-size:34px;font-weight:600;color:${c.folha};text-transform:uppercase;letter-spacing:.08em}
</style></head><body><div class="folha"></div>${conteudo}</body></html>`;
}

const rodape = (n, total, claro = false) =>
  `<div class="rodape" style="${claro ? 'color:#fff' : ''}"><span>${esc(marca.arroba)}</span>${
    total > 1 ? `<span>${n}/${total} ${n < total ? '→' : ''}</span>` : ''
  }</div>`;

export function slideHtml(slide, n, total, formato = 'carrossel') {
  const dims = formato === 'story' ? { largura: 1080, altura: 1920 } : { largura: 1080, altura: 1350 };
  switch (slide.tipo) {
    case 'capa':
      return base(
        `${slide.foto ? fundoFoto(slide.foto) : ''}${selo(slide.selo)}<div style="margin-top:auto;margin-bottom:${slide.foto ? '40px' : 'auto'}">
           ${slide.emoji ? `<div style="font-size:150px;margin-bottom:40px">${slide.emoji}</div>` : ''}
           ${slide.chamada ? `<div class="chamada" style="color:#CFE3C9">${esc(slide.chamada)}</div>` : ''}
           <h1 style="font-size:${slide.titulo.length > 45 ? 96 : 116}px;font-weight:800;margin-top:28px;color:#fff">${rico(slide.titulo)}</h1>
           ${slide.texto ? `<p style="font-size:42px;margin-top:40px;color:#E8F0E4;line-height:1.35">${rico(slide.texto)}</p>` : ''}
         </div>${rodape(n, total, true)}`,
        { ...dims, fundo: c.escuro, corTexto: '#fff' }
      );
    case 'item':
      return base(
        `<div style="margin-top:auto;margin-bottom:auto">
           <div style="font-family:'${marca.fontes.titulo}';font-size:200px;font-weight:800;color:${c.destaque};line-height:1">${esc(slide.numero ?? n - 1)}</div>
           <h2 style="font-size:86px;font-weight:800;margin-top:24px;color:${c.escuro}">${rico(slide.titulo)}</h2>
           <p style="font-size:52px;margin-top:44px;line-height:1.4">${rico(slide.texto)}</p>
         </div>${rodape(n, total)}`,
        dims
      );
    case 'ficha': {
      // ficha da planta: nome popular, cientifico e cuidados em linhas
      const linhas = (slide.linhas || [])
        .map((l) => `<div style="display:flex;gap:28px;align-items:baseline;padding:26px 0;border-bottom:3px solid ${c.folha}33">
            <div style="flex:0 0 250px;font-size:34px;font-weight:600;color:${c.folha};text-transform:uppercase;letter-spacing:.06em">${esc(l.rotulo)}</div>
            <div style="font-size:46px;line-height:1.3">${rico(l.valor)}</div></div>`)
        .join('');
      return base(
        `${selo(slide.selo || 'Ficha da planta', false)}<div style="margin-top:auto;margin-bottom:auto">
           <h2 style="font-size:96px;font-weight:800;color:${c.escuro}">${rico(slide.titulo)}</h2>
           ${slide.cientifico ? `<p style="font-size:40px;font-style:italic;margin-top:14px;opacity:.7">${esc(slide.cientifico)}</p>` : ''}
           <div style="margin-top:40px">${linhas}</div>
         </div>${rodape(n, total)}`,
        dims
      );
    }
    case 'final':
      return base(
        `<div style="margin-top:auto;margin-bottom:auto;text-align:center">
           <div style="font-size:130px">🌿</div>
           <h2 style="font-size:84px;font-weight:800;margin-top:30px;color:${c.escuro}">${rico(slide.titulo || 'Salve para não esquecer')}</h2>
           <p style="font-size:44px;margin-top:36px;line-height:1.4">${rico(slide.texto || 'Siga ' + marca.arroba + ' para mais dicas que salvam plantas.')}</p>
           <div style="display:inline-block;margin-top:56px;padding:26px 48px;border-radius:60px;background:${c.destaque};color:#fff;font-size:40px;font-weight:600">Siga ${esc(marca.arroba)}</div>
         </div>${rodape(n, total)}`,
        dims
      );
    case 'story':
      return base(
        `${slide.foto ? fundoFoto(slide.foto) : ''}${selo(slide.selo)}<div style="margin-top:auto;margin-bottom:auto">
           ${slide.emoji ? `<div style="font-size:170px;margin-bottom:40px">${slide.emoji}</div>` : ''}
           ${slide.chamada ? `<div class="chamada" style="color:#CFE3C9;font-size:40px">${esc(slide.chamada)}</div>` : ''}
           <h1 style="font-size:110px;font-weight:800;margin-top:28px;color:#fff">${rico(slide.titulo)}</h1>
           ${slide.texto ? `<p style="font-size:52px;margin-top:48px;color:#E8F0E4;line-height:1.35">${rico(slide.texto)}</p>` : ''}
         </div>${rodape(1, 1, true)}`,
        { ...dims, fundo: c.escuro, corTexto: '#fff' }
      );
    default:
      throw new Error(`Tipo de slide desconhecido: ${slide.tipo}`);
  }
}

// Camada de texto de uma cena de reel (1080x1920, fundo transparente, vai por cima da foto).
export function cenaReelHtml(cena, n, total) {
  const final = Boolean(cena.final);
  return `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=${marca.fontes.titulo}:opsz,wght@9..144,800&family=${marca.fontes.texto}:wght@600&display=block" rel="stylesheet">
<style>
  *{margin:0;padding:0;box-sizing:border-box}
  html,body{width:1080px;height:1920px;overflow:hidden;background:transparent}
  body{font-family:'${marca.fontes.texto}',sans-serif;color:#fff;position:relative}
  .veu{position:absolute;inset:0;background:${final
    ? `${c.escuro}D9`
    : `linear-gradient(180deg,${c.escuro}66 0%,${c.escuro}00 22%,${c.escuro}00 45%,${c.escuro}E6 78%,${c.escuro}F5 100%)`}}
  .selo{position:absolute;left:80px;top:150px;padding:16px 34px;border-radius:44px;background:${c.destaque};
        font-size:34px;font-weight:600;letter-spacing:.1em;text-transform:uppercase}
  .txt{position:absolute;left:80px;right:80px;${final ? 'top:50%;transform:translateY(-50%);text-align:center' : 'bottom:330px'}}
  h1{font-family:'${marca.fontes.titulo}',serif;font-weight:800;font-size:${final ? 104 : cena.texto.length > 48 ? 92 : 108}px;
     line-height:1.12;word-spacing:.08em;text-shadow:0 4px 24px rgba(0,0,0,.35)}
  mark{background:${c.destaque};color:#fff;padding:0 .14em;border-radius:.12em;box-decoration-break:clone;-webkit-box-decoration-break:clone}
  .rod{position:absolute;left:80px;right:80px;bottom:200px;display:flex;justify-content:space-between;font-size:32px;font-weight:600;opacity:.85}
</style></head><body><div class="veu"></div>
${cena.selo ? `<div class="selo">${esc(cena.selo)}</div>` : ''}
<div class="txt">${final ? '<div style="font-size:140px;margin-bottom:30px">🌿</div>' : ''}<h1>${rico(cena.texto)}</h1></div>
${final ? '' : `<div class="rod"><span>${esc(marca.arroba)}</span><span>${n}/${total}</span></div>`}
</body></html>`;
}
