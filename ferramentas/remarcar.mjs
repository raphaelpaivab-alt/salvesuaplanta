// Redistribui os posts de feed pendentes seguindo a rotina semanal de marca.json (horarios.rotina).
//   node ferramentas/remarcar.mjs                 a partir de agora (+20 min de folga)
//   node ferramentas/remarcar.mjs --inicio 2027-01-02T00:00:00-03:00
// Cada dia tem um horario e um formato preferido (reel ou carrossel). Se acabar um formato,
// o dia usa o outro. Stories nao sao agendados aqui: o publicador cria o repost do feed sozinho.
import fs from 'node:fs';
const marca = JSON.parse(fs.readFileSync('marca.json', 'utf8'));
const ARQ = 'conteudo/fila.json';
const fila = JSON.parse(fs.readFileSync(ARQ, 'utf8'));
const arg = process.argv.includes('--inicio') ? process.argv[process.argv.indexOf('--inicio') + 1] : null;
const inicio = arg ? new Date(arg) : new Date(Date.now() + 20 * 60 * 1000);
const rotina = marca.horarios.rotina;
const DIAS = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sab'];

const restantes = fila.posts.filter((p) => p.status === 'pendente' && p.tipo !== 'story');
const tirar = (tipo) => {
  const i = restantes.findIndex((p) => p.tipo === tipo);
  return i >= 0 ? restantes.splice(i, 1)[0] : restantes.shift();
};

const d0 = new Date(inicio.getTime() - 3 * 3600e3); // relogio de Brasilia
for (let dia = 0; restantes.length && dia < 400; dia++) {
  const d = new Date(Date.UTC(d0.getUTCFullYear(), d0.getUTCMonth(), d0.getUTCDate() + dia));
  const slots = [rotina[DIAS[d.getUTCDay()]] || []].flat();
  for (const slot of slots) {
    if (!restantes.length) break;
    const iso = `${d.toISOString().slice(0, 10)}T${slot.hora}:00-03:00`;
    if (new Date(iso) < inicio) continue;
    const p = tirar(slot.tipo);
    p.quando = iso;
    console.log(iso, DIAS[d.getUTCDay()], p.tipo.padEnd(9), p.id);
  }
}
fila.posts.sort((a, b) => a.quando.localeCompare(b.quando));
fs.writeFileSync(ARQ, JSON.stringify(fila, null, 2) + '\n', 'utf8');
