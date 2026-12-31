// Travas automaticas: nenhum post sai sem passar por aqui.
import fs from 'node:fs';
import path from 'node:path';
import { RAIZ, marca, cfg } from './config.js';

const norm = (s = '') => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

export function textoCompleto(post) {
  const slides = (post.slides || []).map((s) => [s.chamada, s.titulo, s.texto].filter(Boolean).join(' ')).join(' ');
  return [post.legenda || '', slides].join(' ');
}

export function legendaFinal(post) {
  const tags = [...new Set(post.hashtags || [])];
  return [post.legenda || '', tags.length ? '\n\n' + tags.join(' ') : ''].join('').trim();
}

// Devolve a lista de problemas (vazia = pode publicar).
export function checarPost(post, { exigirUrl = true } = {}) {
  const erros = [];
  const legenda = legendaFinal(post);
  const tags = post.hashtags || [];

  if (!['carrossel', 'foto', 'story', 'reel'].includes(post.tipo)) erros.push(`tipo invalido: ${post.tipo}`);
  if (!post.quando || isNaN(new Date(post.quando))) erros.push('data "quando" invalida');
  if (post.tipo !== 'story' && !post.legenda) erros.push('sem legenda');
  if (legenda.length > 2200) erros.push(`legenda com ${legenda.length} caracteres (maximo 2200)`);
  const maxTags = marca.identidade?.max_hashtags ?? 30;
  if (tags.length > maxTags) erros.push(`${tags.length} hashtags (padrao da marca: maximo ${maxTags})`);
  const capa = post.slides?.[0];
  const series = marca.identidade?.series || [];
  if (post.tipo === 'carrossel' && series.length && !series.includes(String(capa?.selo || '').toUpperCase()))
    erros.push(`capa sem selo de serie (use um de: ${series.join(', ')})`);
  const linha1 = (post.legenda || '').split('\n')[0];
  if (post.tipo !== 'story' && linha1.length > (marca.identidade?.gancho_max_caracteres ?? 999))
    erros.push(`1a linha da legenda com ${linha1.length} caracteres (o gancho cabe em ${marca.identidade.gancho_max_caracteres})`);
  if ((legenda.match(/@\w+/g) || []).length > 20) erros.push('mencoes demais');

  // palavras proibidas da marca (promessas, venda antes da hora, produtos perigosos)
  const texto = norm(textoCompleto(post));
  for (const p of marca.proibido || []) {
    // palavra inteira: "cura" nao pega "procura", "compre" nao pega "compreender"
    const re = new RegExp(`(^|[^a-z0-9])${norm(p).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}($|[^a-z0-9])`);
    if (re.test(texto)) erros.push(`contem termo proibido: "${p}"`);
  }
  if (/https?:\/\//i.test(post.legenda || '')) erros.push('link na legenda (o Instagram nao deixa clicar e derruba o alcance)');

  // midias
  const midias = post.tipo === 'reel' ? [post.video].filter(Boolean) : post.midias || [];
  if (!midias.length) erros.push('sem midia (rode o render ou gere o video)');
  if (post.tipo === 'carrossel' && (midias.length < 2 || midias.length > 10))
    erros.push(`carrossel precisa de 2 a 10 imagens (tem ${midias.length})`);
  for (const m of midias) {
    if (!fs.existsSync(path.join(RAIZ, 'docs', m))) erros.push(`arquivo nao encontrado: docs/${m}`);
  }
  if (exigirUrl && !cfg.midiaUrlBase) erros.push('MIDIA_URL_BASE nao configurada');
  return erros;
}

// Confere se o Instagram vai conseguir baixar a midia (endereco publico respondendo).
export async function checarUrls(urls) {
  const erros = [];
  for (const u of urls) {
    try {
      const r = await fetch(u, { method: 'HEAD' });
      if (!r.ok) erros.push(`midia fora do ar (${r.status}): ${u}`);
    } catch (e) {
      erros.push(`midia inacessivel: ${u}`);
    }
  }
  return erros;
}
