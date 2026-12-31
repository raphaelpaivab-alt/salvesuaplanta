// Configuracao: .env (local) + variaveis de ambiente (nuvem).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const arqEnv = path.join(RAIZ, '.env');
if (fs.existsSync(arqEnv)) {
  for (const linha of fs.readFileSync(arqEnv, 'utf8').split(/\r?\n/)) {
    const m = linha.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (!m || linha.trim().startsWith('#')) continue;
    if (!process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
}
const env = (k, padrao = '') => (process.env[k] || padrao).trim();

export const cfg = {
  igUserId: env('IG_USER_ID'),
  igToken: env('IG_ACCESS_TOKEN'),
  graphVersao: env('META_GRAPH_VERSION', 'v23.0'),
  // Endereco publico onde as imagens/videos ficam (GitHub Pages da pasta docs/)
  midiaUrlBase: env('MIDIA_URL_BASE').replace(/\/+$/, ''),
  anthropicKey: env('ANTHROPIC_API_KEY'),
  modeloClaude: env('CLAUDE_MODELO', 'claude-opus-5-5'),
  // Avisos para VOCE (chat privado com o bot do Telegram)
  avisoToken: env('TELEGRAM_BOT_TOKEN'),
  avisoChat: env('TELEGRAM_AVISO_CHAT_ID'),
  pausado: env('PAUSADO').toLowerCase() === 'sim',
};

export const ler = (rel, padrao) => {
  const arq = path.join(RAIZ, rel);
  return fs.existsSync(arq) ? JSON.parse(fs.readFileSync(arq, 'utf8')) : padrao;
};
export const gravar = (rel, dados) =>
  fs.writeFileSync(path.join(RAIZ, rel), JSON.stringify(dados, null, 2) + '\n', 'utf8');

export const marca = ler('marca.json', {});
