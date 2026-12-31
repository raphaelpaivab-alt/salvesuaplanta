// Lote 1 (06 a 18/01/2027): 8 carrosséis + 5 reels no padrão do IDENTIDADE.md.
// Rode: node conteudo/lote-2027-01.mjs   (só adiciona o que ainda não está na fila)
import fs from 'node:fs';
const ARQ = new URL('./fila.json', import.meta.url);
const fila = JSON.parse(fs.readFileSync(ARQ, 'utf8'));

const F = 'marca-arquivos/fotos/';
const R = 'marca-arquivos/fotos/reels/';
const tagsBase = ['#plantasdeapartamento', '#jardinagemparainiciantes', '#plantasemcasa'];
const fim = { tipo: 'final' };
const cenaFim = { texto: 'Salve e siga **@salvesuaplanta**', final: true };

const posts = [
  {
    id: '2027-01-06-ficha-zamioculca', tipo: 'carrossel', quando: '2027-01-06T19:30:00-03:00',
    slides: [
      { tipo: 'capa', selo: 'FICHA DA PLANTA', foto: F + 'zamioculca.jpg', titulo: 'Zamioculca: a planta que **aguenta** quase tudo', texto: 'Pouca luz, pouca água e muito esquecimento.' },
      { tipo: 'ficha', titulo: 'Zamioculca', cientifico: 'Zamioculcas zamiifolia', linhas: [
        { rotulo: 'Luz', valor: 'Luz indireta ou meia-sombra' },
        { rotulo: 'Rega', valor: 'Só com a terra **toda seca**' },
        { rotulo: 'Onde', valor: 'Sala, corredor, escritório' },
        { rotulo: 'Pets', valor: 'Irrita a boca se mastigada: deixe longe' },
      ] },
      { tipo: 'item', numero: 1, titulo: 'Ela guarda água', texto: 'Embaixo da terra tem batatas que armazenam água. Por isso ela aguenta **semanas sem rega**.' },
      { tipo: 'item', numero: 2, titulo: 'O que mata é o excesso', texto: 'Folha amarela e caule mole quase sempre é **água demais**. Em geral, uma rega a cada 2 ou 3 semanas basta.' },
      { tipo: 'item', numero: 3, titulo: 'Pouca luz não é escuro', texto: 'Ela vive bem longe da janela, mas precisa de **claridade**. Cômodo sem luz nenhuma, nenhuma planta aguenta.' },
      fim,
    ],
    legenda: `Zamioculca: a planta perfeita pra quem esquece de regar 🌿

Ela é das mais fáceis de manter em apartamento, e o maior risco é cuidar demais.

1️⃣ Luz: indireta ou meia-sombra
2️⃣ Rega: só quando a terra secar por completo
3️⃣ Onde: sala, corredor ou escritório
4️⃣ Atenção: irrita a boca de pets e crianças se mastigada

Você tem uma aí? Conta nos comentários há quanto tempo ela está com você 👇
Salva pra consultar depois 📌`,
    hashtags: [...tagsBase, '#zamioculca', '#plantasfaceis'],
  },
  {
    id: '2027-01-07-reel-teste-do-dedo', tipo: 'reel', quando: '2027-01-07T12:00:00-03:00',
    reel: { trilha: 'marca-arquivos/trilhas/trilha-leve.mp3', cenas: [
      { foto: R + 'r1-a.jpg', selo: 'PASSO A PASSO', texto: 'Pare de regar sua planta no **dia fixo**', dur: 3.2 },
      { foto: R + 'r1-b.jpg', texto: 'Enfie o dedo **2 cm** na terra', dur: 3 },
      { foto: R + 'r1-c.jpg', texto: 'Seca? **Rega** até a água sair pelo furo', dur: 3.2 },
      { foto: R + 'r1-d.jpg', texto: 'Úmida? **Espera** mais uns dias', dur: 3 },
      { foto: R + 'r1-b.jpg', ...cenaFim, dur: 2.6 },
    ] },
    legenda: `O jeito mais simples de saber a hora de regar 👆

Planta não bebe água por calendário. O teste do dedo funciona pra quase todas:

1️⃣ Enfie o dedo uns 2 cm na terra
2️⃣ Seca: regue até a água sair pelo furo do vaso
3️⃣ Úmida: espere mais uns dias e teste de novo

Você rega por dia fixo ou já faz o teste? 👇
Salva pra consultar depois 📌`,
    hashtags: [...tagsBase, '#regadeplantas', '#dicasdejardinagem'],
  },
  {
    id: '2027-01-08-sos-folha-amarela', tipo: 'carrossel', quando: '2027-01-08T19:30:00-03:00',
    slides: [
      { tipo: 'capa', selo: 'SOS PLANTA', foto: F + 'folha-amarela.jpg', titulo: 'Folha **amarela**? Veja as 4 causas', texto: 'E o que fazer em cada uma.' },
      { tipo: 'item', numero: 1, titulo: 'Água demais', texto: 'A causa nº 1. Folha amarela e **mole**, terra sempre úmida. Pare de regar até a terra secar.' },
      { tipo: 'item', numero: 2, titulo: 'Falta de luz', texto: 'Folhas amarelam e caem, a planta fica rala. Leve para **mais perto da janela**.' },
      { tipo: 'item', numero: 3, titulo: 'Folha velha', texto: 'Uma folha de baixo amarelando de vez em quando é **normal**. A planta está trocando de folha.' },
      { tipo: 'item', numero: 4, titulo: 'Falta de nutriente', texto: 'Folhas novas nascem pálidas e a planta para de crescer. Hora de **adubar** com adubo para plantas de folha.' },
      fim,
    ],
    legenda: `Folha amarela não é sentença de morte 🍂

Antes de mexer na planta, descubra a causa. Quase sempre é uma destas:

1️⃣ Água demais (a mais comum)
2️⃣ Falta de luz
3️⃣ Folha velha (normal, se for uma de cada vez)
4️⃣ Falta de nutriente

Arrasta pro lado e veja o que fazer em cada caso 👉

Qual planta sua está com folha amarela? Conta aqui 👇
Salva pra consultar depois 📌`,
    hashtags: [...tagsBase, '#folhaamarela', '#cuidadoscomplantas'],
  },
  {
    id: '2027-01-09-canto-pouca-luz', tipo: 'carrossel', quando: '2027-01-09T12:00:00-03:00',
    slides: [
      { tipo: 'capa', selo: 'PRA CADA CANTO', foto: F + 'pouca-luz.jpg', titulo: '5 plantas para apartamento com **pouca luz**' },
      { tipo: 'item', numero: 1, titulo: 'Zamioculca', texto: 'A mais resistente da lista. Rega **só com a terra seca**.' },
      { tipo: 'item', numero: 2, titulo: 'Espada-de-são-jorge', texto: 'Aguenta canto com pouca claridade e **esquecimento**. Rega espaçada.' },
      { tipo: 'item', numero: 3, titulo: 'Jiboia', texto: 'Cresce rápido e **avisa** quando tem sede: as folhas murcham.' },
      { tipo: 'item', numero: 4, titulo: 'Aglaonema', texto: 'Folhas coloridas sem precisar de sol. Gosta de terra **levemente úmida**.' },
      { tipo: 'item', numero: 5, titulo: 'Lírio-da-paz', texto: 'Floresce até na meia-sombra. Murcha quando falta água e **volta** depois da rega.' },
      { tipo: 'final', titulo: 'Salve para não esquecer', texto: 'Pouca luz não é escuro: o canto precisa enxergar o céu pela janela. Várias delas fazem mal a pets se mastigadas.' },
    ],
    legenda: `Seu apartamento é escuro? Essas 5 dão conta 🌿

Pouca luz não quer dizer escuro total: o lugar precisa receber claridade da janela.

1️⃣ Zamioculca
2️⃣ Espada-de-são-jorge
3️⃣ Jiboia
4️⃣ Aglaonema
5️⃣ Lírio-da-paz

Tem pet em casa? Deixe todas fora do alcance, porque várias irritam se mastigadas.

Qual dessas você já tem aí? 👇
Salva pra consultar depois 📌`,
    hashtags: [...tagsBase, '#plantasdesombra', '#plantasdeinterior'],
  },
  {
    id: '2027-01-10-reel-impossiveis-de-matar', tipo: 'reel', quando: '2027-01-10T19:30:00-03:00',
    reel: { trilha: 'marca-arquivos/trilhas/trilha-marimba.mp3', cenas: [
      { foto: R + 'r2-a.jpg', selo: 'PRA CADA CANTO', texto: '3 plantas quase **impossíveis** de matar', dur: 3.2 },
      { foto: R + 'r2-b.jpg', texto: '1. **Zamioculca**: aguenta pouca luz e esquecimento', dur: 3.2 },
      { foto: R + 'r2-c.jpg', texto: '2. **Espada-de-são-jorge**: rega bem espaçada', dur: 3.2 },
      { foto: R + 'r2-d.jpg', texto: '3. **Jiboia**: as folhas murcham quando ela tem sede', dur: 3.2 },
      { foto: R + 'r2-a.jpg', ...cenaFim, dur: 2.6 },
    ] },
    legenda: `Começando agora com plantas? Comece por estas 3 🪴

1️⃣ Zamioculca: aguenta pouca luz e semanas sem água
2️⃣ Espada-de-são-jorge: rega só quando a terra secar
3️⃣ Jiboia: murcha quando tem sede e volta depois da rega

O segredo das três é o mesmo: menos água do que você imagina.

Qual delas você já matou sem querer? 😅👇
Salva pra consultar depois 📌`,
    hashtags: [...tagsBase, '#plantasfaceis', '#jiboia'],
  },
  {
    id: '2027-01-11-mito-borra-de-cafe', tipo: 'carrossel', quando: '2027-01-11T12:00:00-03:00',
    slides: [
      { tipo: 'capa', selo: 'MITO OU VERDADE', foto: F + 'borra-cafe.jpg', titulo: 'Borra de café **aduba** mesmo?' },
      { tipo: 'item', numero: 1, titulo: 'Aduba? Em parte', texto: 'Tem nitrogênio, mas libera **pouco e devagar**. Não substitui o adubo.' },
      { tipo: 'item', numero: 2, titulo: 'Camada por cima? Mito', texto: 'A borra **empedra e mofa** na superfície e atrapalha a água de chegar na raiz.' },
      { tipo: 'item', numero: 3, titulo: 'O jeito certo', texto: 'Deixe secar e misture **1 colher** na terra uma vez por mês, ou jogue na composteira.' },
      { tipo: 'item', numero: 4, titulo: 'Espanta pragas? Não conte com isso', texto: 'Não há prova de que funcione. Contra praga, o melhor é **olhar a planta** toda semana.' },
      fim,
    ],
    legenda: `Borra de café na planta: ajuda ou atrapalha? ☕

Veredito: ajuda um pouco, se for do jeito certo.

1️⃣ Aduba? Em parte: pouco e devagar
2️⃣ Camada grossa por cima? Mito: empedra e mofa
3️⃣ Jeito certo: seca, 1 colher misturada na terra por mês
4️⃣ Espanta praga? Não conte com isso

Você já usa borra de café nas suas plantas? 👇
Salva pra consultar depois 📌`,
    hashtags: [...tagsBase, '#borradecafe', '#adubocaseiro'],
  },
  {
    id: '2027-01-12-passo-muda-jiboia', tipo: 'carrossel', quando: '2027-01-12T19:30:00-03:00',
    slides: [
      { tipo: 'capa', selo: 'PASSO A PASSO', foto: F + 'muda-jiboia.jpg', titulo: 'Muda de jiboia **na água** em 5 passos' },
      { tipo: 'item', numero: 1, titulo: 'Ache o nó', texto: 'É a **bolinha marrom** no caule, perto de onde sai a folha. É dali que nasce a raiz.' },
      { tipo: 'item', numero: 2, titulo: 'Corte abaixo do nó', texto: 'Um pedaço de 10 a 15 cm, com tesoura **limpa**, logo abaixo de um nó.' },
      { tipo: 'item', numero: 3, titulo: 'Tire as folhas de baixo', texto: 'Folha dentro da água **apodrece**. Deixe só os nós submersos.' },
      { tipo: 'item', numero: 4, titulo: 'Luz e água limpa', texto: 'Vidro perto da janela, sem sol direto. **Troque a água** uma vez por semana.' },
      { tipo: 'item', numero: 5, titulo: 'Espere a raiz', texto: 'Em 2 a 4 semanas aparecem raízes. Com **3 a 5 cm**, pode passar para a terra.' },
      fim,
    ],
    legenda: `Uma jiboia vira várias, de graça 🌱

É a muda mais fácil de fazer em casa:

1️⃣ Ache o nó (a bolinha marrom no caule)
2️⃣ Corte 10 a 15 cm logo abaixo dele
3️⃣ Tire as folhas que ficariam na água
4️⃣ Vidro com luz indireta e água trocada toda semana
5️⃣ Raiz com 3 a 5 cm: pode ir pra terra

Já fez muda na água? Comenta como ficou 👇
Salva pra consultar depois 📌`,
    hashtags: [...tagsBase, '#jiboia', '#mudadeplanta'],
  },
  {
    id: '2027-01-13-reel-vaso-sem-furo', tipo: 'reel', quando: '2027-01-13T12:00:00-03:00',
    reel: { trilha: 'marca-arquivos/trilhas/trilha-leve.mp3', cenas: [
      { foto: R + 'r3-a.jpg', selo: 'ERRO COMUM', texto: 'Esse vaso bonito pode estar **matando** sua planta', dur: 3.4 },
      { foto: R + 'r3-b.jpg', texto: 'Sem furo, a água **acumula** no fundo', dur: 3 },
      { foto: R + 'r3-c.jpg', texto: 'A raiz fica encharcada e **apodrece**', dur: 3 },
      { foto: R + 'r3-d.jpg', texto: 'Solução: vaso **com furo** dentro do cachepô', dur: 3.4 },
      { foto: R + 'r3-a.jpg', ...cenaFim, dur: 2.6 },
    ] },
    legenda: `O vaso sem furo é um dos maiores assassinos de planta 🪴

1️⃣ A água da rega não tem por onde sair
2️⃣ Ela fica parada no fundo
3️⃣ A raiz encharca e apodrece em silêncio

A solução é simples: plante num vaso com furo e coloque ele dentro do cachepô bonito. Depois da rega, esvazie a água que juntar.

Seus vasos têm furo? 👇
Salva pra consultar depois 📌`,
    hashtags: [...tagsBase, '#vasodeplanta', '#dicasdejardinagem'],
  },
  {
    id: '2027-01-14-erro-rega-demais', tipo: 'carrossel', quando: '2027-01-14T19:30:00-03:00',
    slides: [
      { tipo: 'capa', selo: 'ERRO COMUM', foto: F + 'rega.jpg', titulo: '5 sinais de que você está **regando demais**' },
      { tipo: 'item', numero: 1, titulo: 'Terra sempre úmida', texto: 'Dias depois da rega e a terra **continua molhada**. A raiz não respira.' },
      { tipo: 'item', numero: 2, titulo: 'Folha amarela e mole', texto: 'Folha de sede fica seca e crocante. A de água demais fica **mole**.' },
      { tipo: 'item', numero: 3, titulo: 'Mosquinhas no vaso', texto: 'Aquelas mosquinhas pretas adoram **terra encharcada**.' },
      { tipo: 'item', numero: 4, titulo: 'Mofo e cheiro ruim', texto: 'Mancha branca na terra ou **cheiro de podre** vindo do vaso.' },
      { tipo: 'item', numero: 5, titulo: 'Base do caule escura', texto: 'Caule mole e escuro perto da terra é **raiz apodrecendo**. Tire do vaso, corte o que estiver preto e troque a terra.' },
      fim,
    ],
    legenda: `Mais planta morre de água demais do que de sede 💧

Fique de olho nestes sinais:

1️⃣ Terra úmida dias depois da rega
2️⃣ Folha amarela e mole
3️⃣ Mosquinhas pretas no vaso
4️⃣ Mofo ou cheiro ruim
5️⃣ Base do caule escura e mole

Viu algum? Pare de regar e deixe a terra secar antes da próxima rega.

Qual desses sinais você já viu aí? 👇
Salva pra consultar depois 📌`,
    hashtags: [...tagsBase, '#regadeplantas', '#cuidadoscomplantas'],
  },
  {
    id: '2027-01-15-canto-sol-varanda', tipo: 'carrossel', quando: '2027-01-15T12:00:00-03:00',
    slides: [
      { tipo: 'capa', selo: 'PRA CADA CANTO', foto: F + 'sol-varanda.jpg', titulo: '4 plantas que **amam** sol forte na varanda' },
      { tipo: 'item', numero: 1, titulo: 'Cactos e suculentas', texto: 'Quanto mais sol, mais cor. Rega **só com a terra seca**.' },
      { tipo: 'item', numero: 2, titulo: 'Alecrim', texto: 'Tempero e planta de sol ao mesmo tempo. Não gosta de **terra encharcada**.' },
      { tipo: 'item', numero: 3, titulo: 'Primavera (buganvília)', texto: 'Floresce muito no sol pleno. Cresce bem em **vaso grande**.' },
      { tipo: 'item', numero: 4, titulo: 'Hibisco', texto: 'Flores grandes o ano todo com sol e **rega regular**.' },
      { tipo: 'final', titulo: 'Salve para não esquecer', texto: 'Planta que vinha da sombra vai para o sol **aos poucos**, para não queimar as folhas.' },
    ],
    legenda: `Varanda que pega sol o dia todo? Aproveite ☀️

Essas 4 gostam de sol forte:

1️⃣ Cactos e suculentas
2️⃣ Alecrim
3️⃣ Primavera (buganvília)
4️⃣ Hibisco

Dica: se a planta estava na sombra, leve para o sol aos poucos, em uma ou duas semanas, para não queimar.

Sua varanda pega sol de manhã ou à tarde? 👇
Salva pra consultar depois 📌`,
    hashtags: [...tagsBase, '#varandacomplantas', '#plantasdesol'],
  },
  {
    id: '2027-01-16-reel-mito-quarto', tipo: 'reel', quando: '2027-01-16T19:30:00-03:00',
    reel: { trilha: 'marca-arquivos/trilhas/trilha-marimba.mp3', cenas: [
      { foto: R + 'r4-a.jpg', selo: 'MITO OU VERDADE', texto: 'Planta no quarto faz **mal** à noite?', dur: 3.2 },
      { foto: R + 'r4-b.jpg', texto: 'À noite, a planta solta um pouco de **gás carbônico**', dur: 3.4 },
      { foto: R + 'r4-c.jpg', texto: 'Mas é **muito menos** do que uma pessoa dormindo do seu lado', dur: 3.6 },
      { foto: R + 'r4-d.jpg', texto: 'Veredito: **mito**. Pode ter planta no quarto', dur: 3.2 },
      { foto: R + 'r4-a.jpg', ...cenaFim, dur: 2.6 },
    ] },
    legenda: `Pode dormir com planta no quarto? 🌙

Sim! É mito que faz mal.

1️⃣ À noite, a planta respira e solta um pouco de gás carbônico
2️⃣ A quantidade é muito menor do que a de uma pessoa ou de um pet no mesmo quarto
3️⃣ Uma ou várias plantas no quarto não fazem mal à saúde

Só deixe longe do alcance de pets e crianças as que são tóxicas se mastigadas.

Você tem planta no quarto? 👇
Salva pra consultar depois 📌`,
    hashtags: [...tagsBase, '#mitoouverdade', '#plantasdeinterior'],
  },
  {
    id: '2027-01-17-sos-ponta-marrom', tipo: 'carrossel', quando: '2027-01-17T12:00:00-03:00',
    slides: [
      { tipo: 'capa', selo: 'SOS PLANTA', foto: F + 'ponta-marrom.jpg', titulo: 'Ponta da folha **marrom**: o que é e como resolver' },
      { tipo: 'item', numero: 1, titulo: 'Ar seco', texto: 'Ar-condicionado e vento secam a ponta primeiro. Afaste a planta da **saída de ar**.' },
      { tipo: 'item', numero: 2, titulo: 'Rega irregular', texto: 'Secar demais e depois encharcar estressa a planta. Faça o **teste do dedo** antes de regar.' },
      { tipo: 'item', numero: 3, titulo: 'Adubo demais', texto: 'Crosta branca na terra ou no vaso é **sal acumulado**. Regue bem para lavar e adube menos.' },
      { tipo: 'item', numero: 4, titulo: 'Sol direto', texto: 'Mancha marrom seca no meio da folha é **queimadura**. Mude para luz indireta.' },
      { tipo: 'item', numero: 5, titulo: 'E a parte marrom?', texto: 'Não volta a ficar verde. Corte só a ponta seca com **tesoura limpa**, seguindo o formato da folha.' },
      fim,
    ],
    legenda: `Ponta da folha marrom? A planta está pedindo ajuda 🍃

As causas mais comuns:

1️⃣ Ar seco (ar-condicionado e vento)
2️⃣ Rega irregular
3️⃣ Adubo demais
4️⃣ Sol direto

A parte marrom não volta a ficar verde: corte só a ponta seca com tesoura limpa, seguindo o formato da folha.

Qual planta sua está com a ponta marrom? 👇
Salva pra consultar depois 📌`,
    hashtags: [...tagsBase, '#folhamarrom', '#cuidadoscomplantas'],
  },
  {
    id: '2027-01-18-reel-falta-de-luz', tipo: 'reel', quando: '2027-01-18T19:30:00-03:00',
    reel: { trilha: 'marca-arquivos/trilhas/trilha-leve.mp3', cenas: [
      { foto: R + 'r5-a.jpg', selo: 'SOS PLANTA', texto: 'Sua planta está **esticada** e sem cor?', dur: 3.2 },
      { foto: R + 'r5-b.jpg', texto: 'Caule fino, folha pequena e tudo **virado para a janela**', dur: 3.4 },
      { foto: R + 'r5-c.jpg', texto: 'Isso é **falta de luz**', dur: 2.8 },
      { foto: R + 'r5-d.jpg', texto: 'Leve para **mais perto da janela** e gire o vaso toda semana', dur: 3.6 },
      { foto: R + 'r5-a.jpg', ...cenaFim, dur: 2.6 },
    ] },
    legenda: `Planta esticada, fininha e pendendo pro lado? 🌱

É falta de luz. Ela está crescendo atrás da claridade.

1️⃣ Caule fino e comprido entre as folhas
2️⃣ Folhas novas pequenas e pálidas
3️⃣ Tudo virado para a janela

O que fazer: leve para mais perto da janela e gire o vaso toda semana, para crescer por igual.

A sua está assim? Conta aqui 👇
Salva pra consultar depois 📌`,
    hashtags: [...tagsBase, '#plantasdeinterior', '#dicasdejardinagem'],
  },
];

let n = 0;
for (const p of posts) {
  if (fila.posts.some((x) => x.id === p.id)) continue;
  fila.posts.push({ ...p, status: 'pendente' });
  n++;
}
fila.posts.sort((a, b) => a.quando.localeCompare(b.quando));
fs.writeFileSync(ARQ, JSON.stringify(fila, null, 2) + '\n', 'utf8');
console.log(`${n} post(s) adicionados. Fila: ${fila.posts.length}.`);
