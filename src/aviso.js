// Avisos para voce no Telegram (chat privado com o bot). Silencioso se nao configurado.
import { cfg } from './config.js';

export async function avisar(texto) {
  if (!cfg.avisoToken || !cfg.avisoChat) {
    console.log(`[aviso] ${texto}`);
    return;
  }
  try {
    await fetch(`https://api.telegram.org/bot${cfg.avisoToken}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: cfg.avisoChat, text: texto, disable_web_page_preview: true }),
    });
  } catch (e) {
    console.warn(`[aviso] falhou: ${e.message}`);
  }
}
