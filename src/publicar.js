// NUVEM: publica os posts da fila cujo horario ja chegou.
//   node src/publicar.js            publica o que venceu
//   node src/publicar.js --checar   so confere a fila inteira, nao publica
import { cfg, ler, gravar } from './config.js';
import { checarPost, checarUrls, legendaFinal } from './checar.js';
import * as ig from './instagram.js';
import { avisar } from './aviso.js';

const SO_CHECAR = process.argv.includes('--checar');
// Post atrasado mais de 6h (ex: GitHub fora do ar) e pulado para nao publicar fora de hora.
const ATRASO_MAXIMO_H = 6;

async function publicar(post) {
  const url = (m) => `${cfg.midiaUrlBase}/${m}`;
  const legenda = legendaFinal(post);
  switch (post.tipo) {
    case 'carrossel': {
      const urls = post.midias.map(url);
      await bloquearSeFora(urls);
      return ig.publicarCarrossel(urls, legenda);
    }
    case 'foto': {
      const u = url(post.midias[0]);
      await bloquearSeFora([u]);
      return ig.publicarFoto(u, legenda);
    }
    case 'story': {
      const urls = post.midias.map(url);
      await bloquearSeFora(urls);
      let ultimo;
      for (const u of urls) ultimo = await ig.publicarStory(u);
      return ultimo;
    }
    case 'reel': {
      const u = url(post.video);
      const capa = post.capa ? url(post.capa) : undefined;
      await bloquearSeFora([u, capa].filter(Boolean));
      return ig.publicarReel(u, legenda, { capaUrl: capa });
    }
  }
}

async function bloquearSeFora(urls) {
  const erros = await checarUrls(urls);
  if (erros.length) throw new Error(erros.join('; '));
}

async function main() {
  const fila = ler('conteudo/fila.json', { posts: [] });
  const agora = Date.now();

  if (SO_CHECAR) {
    let ruins = 0;
    for (const p of fila.posts.filter((p) => p.status === 'pendente')) {
      const erros = checarPost(p, { exigirUrl: false });
      console.log(`${erros.length ? '✗' : '✓'} ${p.quando}  ${p.tipo.padEnd(9)} ${p.id}`);
      erros.forEach((e) => console.log(`     - ${e}`));
      if (erros.length) ruins++;
    }
    process.exitCode = ruins ? 1 : 0;
    return;
  }

  if (cfg.pausado) {
    console.log('PAUSADO=sim: nada sera publicado.');
    return;
  }
  if (!ig.instagramConfigurado()) throw new Error('Configure IG_USER_ID e IG_ACCESS_TOKEN.');

  const vencidos = fila.posts
    .filter((p) => p.status === 'pendente' && new Date(p.quando).getTime() <= agora)
    .sort((a, b) => new Date(a.quando) - new Date(b.quando));

  if (!vencidos.length) {
    console.log('Nada para publicar agora.');
    return;
  }

  for (const post of vencidos) {
    const atrasoH = (agora - new Date(post.quando).getTime()) / 3600000;
    if (atrasoH > ATRASO_MAXIMO_H) {
      post.status = 'pulado';
      post.motivo = `atrasou ${atrasoH.toFixed(1)}h`;
      await avisar(`⏭️ Pulei "${post.id}": passou ${atrasoH.toFixed(0)}h do horário.`);
      continue;
    }
    const erros = checarPost(post);
    if (erros.length) {
      post.status = 'bloqueado';
      post.motivo = erros.join('; ');
      await avisar(`⛔ NÃO publiquei "${post.id}" (trava de segurança):\n- ${erros.join('\n- ')}`);
      continue;
    }
    try {
      const mediaId = await publicar(post);
      post.status = 'publicado';
      post.publicado_em = new Date().toISOString();
      post.ig_media_id = mediaId;
      let link = '';
      try {
        link = await ig.linkDoPost(mediaId);
        post.link = link;
      } catch {}
      console.log(`✓ publicado ${post.id} ${link}`);
      await avisar(`✅ Publicado: ${post.tipo} "${post.id}"\n${link}\n\nPara pausar tudo: defina PAUSADO=sim no GitHub.`);
    } catch (e) {
      post.tentativas = (post.tentativas || 0) + 1;
      post.ultimo_erro = e.message;
      if (post.tentativas >= 3) post.status = 'erro';
      console.error(`✗ ${post.id}: ${e.message}`);
      await avisar(`⚠️ Falha ao publicar "${post.id}" (tentativa ${post.tentativas}/3):\n${e.message}`);
    }
  }
  gravar('conteudo/fila.json', fila);
}

main().catch(async (e) => {
  console.error('ERRO:', e.message);
  await avisar(`⚠️ Erro no publicador: ${e.message}`);
  process.exit(1);
});
