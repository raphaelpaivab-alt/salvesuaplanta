// Redistribui os posts pendentes da fila a partir de agora (ou de --inicio), na ordem atual.
//   node ferramentas/remarcar.mjs                 feed nos horários de marca.json, stories às 09:00
//   node ferramentas/remarcar.mjs --inicio 2027-01-02T00:00:00-03:00
// Um post de feed por dia, alternando 12:00 e 19:30 (IDENTIDADE.md). Story vai para o 1º horário de story livre.
import fs from 'node:fs';
const marca = JSON.parse(fs.readFileSync('marca.json', 'utf8'));
const ARQ = 'conteudo/fila.json';
const fila = JSON.parse(fs.readFileSync(ARQ, 'utf8'));
const arg = process.argv.includes('--inicio') ? process.argv[process.argv.indexOf('--inicio') + 1] : null;
const inicio = arg ? new Date(arg) : new Date(Date.now() + 20 * 60 * 1000); // folga de 20 min

// horários em Brasília (-03:00), em ordem, a partir do início
function* horarios(lista, umPorDia = false) {
  const d0 = new Date(inicio.getTime() - 3 * 3600e3); // relógio de Brasília
  let n = 0;
  for (let dia = 0; dia < 400; dia++) {
    const d = new Date(Date.UTC(d0.getUTCFullYear(), d0.getUTCMonth(), d0.getUTCDate() + dia));
    const ymd = d.toISOString().slice(0, 10);
    const isos = lista.map((h) => `${ymd}T${h}:00-03:00`).filter((iso) => new Date(iso) >= inicio);
    if (!umPorDia) { yield* isos; continue; }
    // 1 por dia, alternando: tenta o horário da vez; se já passou hoje, pega o outro
    const vez = lista[n % lista.length];
    const iso = isos.find((x) => x.includes(`T${vez}`)) || isos[0];
    if (iso) { n++; yield iso; }
  }
}
const feed = horarios(marca.horarios.feed, true); // 1 post de feed por dia, alternando os horários
const story = horarios(marca.horarios.stories);
for (const p of fila.posts) {
  if (p.status !== 'pendente') continue;
  p.quando = (p.tipo === 'story' ? story : feed).next().value;
  console.log(p.quando, p.tipo.padEnd(9), p.id);
}
fila.posts.sort((a, b) => a.quando.localeCompare(b.quando));
fs.writeFileSync(ARQ, JSON.stringify(fila, null, 2) + '\n', 'utf8');
