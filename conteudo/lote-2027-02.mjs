// Lote 2: 7 carrosséis + 7 reels no padrão do IDENTIDADE.md.
// Rode: node conteudo/lote-2027-02.mjs   (só adiciona o que ainda não está na fila; --atualizar regrava os pendentes)
import fs from 'node:fs';
const ARQ = new URL('./fila.json', import.meta.url);
const fila = JSON.parse(fs.readFileSync(ARQ, 'utf8'));

const F = 'marca-arquivos/fotos/';
const foto = (n) => ({ foto: `${F}reels/${n}.jpg` });
const v = (id, ini = 1, x) => ({ video: `marca-arquivos/videos/px${id}.mp4`, ini, ...(x === undefined ? {} : { x }) });
const LEVE = 'marca-arquivos/trilhas/trilha-leve.mp3';
const MARIMBA = 'marca-arquivos/trilhas/trilha-marimba.mp3';
const fim = { tipo: 'final' };

const posts = [
  // ---------- REELS ----------
  {
    id: '2027-01-19-reel-orquidea-sem-flor', tipo: 'reel',
    reel: { trilha: LEVE, cenas: [
      { selo: 'SOS PLANTA', texto: 'Orquídea sem flor **não** está morta', dur: 3.8, midia: [v(151846, 2), foto('orq-vaso')] },
      { texto: 'Raiz firme, verde ou prateada? Ela está **viva**', dur: 4.6, midia: [foto('orq-raiz'), foto('orq-raiz2')] },
      { texto: 'Regue só quando a raiz ficar **prateada**', dur: 4, midia: [v(117991, 2), v(215689, 1)] },
      { texto: 'Muita luz, **sem sol direto**, e paciência', dur: 4, midia: [v(124749, 2), v(216659, 1)] },
      { texto: 'A sua já **voltou** a florir? 👇', final: true, dur: 3.5, midia: [v(215689, 3)] },
    ] },
    legenda: `Sua orquídea perdeu as flores? Não jogue fora 🌸

A orquídea mais comum nas casas, a phalaenopsis, descansa depois da florada. Muita gente descarta a planta viva.

1️⃣ Olhe a raiz: firme, verde ou prateada, está viva. Marrom e mole, apodreceu
2️⃣ Regue só quando a raiz ficar prateada, e deixe escorrer bem
3️⃣ Luz: clara, perto da janela, sem sol direto
4️⃣ Paciência: pode levar meses até a próxima florada

A sua já voltou a florir? Conta aqui 👇
Salva pra consultar depois 📌`,
    hashtags: ['#orquideas', '#phalaenopsis', '#comocuidardeorquideas', '#plantasemcasa', '#jardinagem'],
  },
  {
    id: '2027-01-20-reel-mosquinha-no-vaso', tipo: 'reel',
    reel: { trilha: MARIMBA, cenas: [
      { selo: 'SOS PLANTA', texto: 'Mosquinha preta **voando** no vaso?', dur: 3.8, midia: [v(375215, 1, 0.6), v(109225, 3)] },
      { texto: 'Ela põe ovos na **terra molhada**', dur: 3.6, midia: [v(127673, 2), v(115298, 1)] },
      { texto: 'Deixe secar os **2 cm de cima** antes de regar', dur: 4.4, midia: [v(375215, 4.5), v(72975, 3)] },
      { texto: 'Armadilha **amarela** adesiva pega as adultas', dur: 4.2, midia: [v(375226, 1), v(375231, 2)] },
      { texto: 'Já apareceu **aí**? 👇', final: true, dur: 3.5, midia: [v(375231, 4)] },
    ] },
    legenda: `Mosquinhas pretas saindo da terra do vaso? 🪰

É o fungus gnat, e ele aparece quando a terra fica úmida demais.

1️⃣ Deixe os 2 cm de cima da terra secarem antes de regar de novo
2️⃣ Use armadilha amarela adesiva perto do vaso para pegar as adultas
3️⃣ Jogue fora a água que sobra no pratinho
4️⃣ Repita por algumas semanas, porque os ovos continuam nascendo

Já apareceu na sua casa? 👇
Salva pra consultar depois 📌`,
    hashtags: ['#plantas', '#mosquinhadaplanta', '#pragasdeplantas', '#regadeplantas', '#plantasdeapartamento'],
  },
  {
    id: '2027-01-21-reel-borrifar-agua', tipo: 'reel',
    reel: { trilha: LEVE, cenas: [
      { selo: 'MITO OU VERDADE', texto: 'Borrifar água nas folhas **ajuda**?', dur: 3.8, midia: [v(37187, 3, 0.85), v(203878, 2)] },
      { texto: 'A umidade só sobe **por alguns minutos**', dur: 4, midia: [v(138222, 3), v(375229, 1, 0.7)] },
      { texto: 'E folha sempre molhada pode pegar **fungo**', dur: 4.2, midia: [v(11463, 3), v(74233, 3)] },
      { texto: 'Funciona melhor **juntar as plantas** num canto', dur: 4.4, midia: [v(375253, 1, 0.3), v(375233, 1, 0.8)] },
      { texto: 'Você **borrifa** as suas? 👇', final: true, dur: 3.5, midia: [v(375237, 1)] },
    ] },
    legenda: `Borrifar água na planta: ajuda ou é mito? 💦

Veredito: quase mito. Refresca por uns minutos, mas não muda a umidade do ambiente.

1️⃣ A água evapora rápido e o ar volta a ficar seco
2️⃣ Folha molhada o tempo todo facilita fungo e mancha
3️⃣ Plantas juntas num canto mantêm o ar mais úmido entre elas
4️⃣ Em casa com ar muito seco, o umidificador é o que resolve

Você borrifa as suas? 👇
Salva pra consultar depois 📌`,
    hashtags: ['#plantasdeinterior', '#mitoouverdade', '#umidadedoar', '#cuidadoscomplantas', '#jardinagemparainiciantes'],
  },
  {
    id: '2027-01-22-reel-plantas-banheiro', tipo: 'reel',
    reel: { trilha: MARIMBA, cenas: [
      { selo: 'PRA CADA CANTO', texto: '3 plantas que **amam** banheiro com janela', dur: 4.2, midia: [foto('banh-a'), foto('banh-b')] },
      { texto: '1. **Samambaia**: adora ar úmido', dur: 3.8, midia: [v(375263, 1)] },
      { texto: '2. **Jiboia**: linda caindo da prateleira', dur: 4, midia: [foto('jiboia-b'), v(375255, 3)] },
      { texto: '3. **Lírio-da-paz**: luz suave e terra úmida', dur: 4, midia: [foto('lirio')] },
      { texto: 'Seu banheiro **tem janela**? 👇', final: true, dur: 3.5, midia: [v(31991, 2)] },
    ] },
    legenda: `O banheiro pode ser o melhor canto pra planta 🚿

O vapor do banho deixa o ar úmido, e estas 3 gostam disso:

1️⃣ Samambaia: gosta de ar úmido e luz indireta
2️⃣ Jiboia: cresce bem em prateleira e avisa quando tem sede
3️⃣ Lírio-da-paz: vai bem na luz suave, com a terra levemente úmida

Precisa ter janela: sem claridade nenhuma, nenhuma delas aguenta. Jiboia e lírio-da-paz irritam a boca de pets, então deixe fora do alcance.

Seu banheiro tem janela? 👇
Salva pra consultar depois 📌`,
    hashtags: ['#decoracaocomplantas', '#plantasnobanheiro', '#samambaia', '#liriodapaz', '#plantasdeapartamento'],
  },
  {
    id: '2027-01-23-reel-regar-suculenta', tipo: 'reel',
    reel: { trilha: LEVE, cenas: [
      { selo: 'PASSO A PASSO', texto: 'Suculenta raramente morre de sede. Morre de **água**', dur: 4.6, midia: [v(131023, 2), v(68564, 2)] },
      { texto: '1. Regue a **terra**, não as folhas', dur: 3.8, midia: [foto('suc-a'), v(217692, 1)] },
      { texto: '2. Molhe até a água **sair pelo furo**', dur: 3.8, midia: [foto('suc-b')] },
      { texto: '3. Só regue de novo com a terra **toda seca**', dur: 4.4, midia: [v(81073, 2, 0.65), foto('cacto')] },
      { texto: 'Quantas você já **perdeu**? 😅👇', final: true, dur: 3.5, midia: [v(68564, 8)] },
    ] },
    legenda: `Sua suculenta apodrece e você não sabe por quê? 🌵

Ela guarda água nas folhas. Por isso sofre mais com excesso do que com sede.

1️⃣ Regue a terra, não as folhas
2️⃣ Molhe bem, até a água sair pelo furo do vaso
3️⃣ Só regue de novo quando a terra secar por inteiro
4️⃣ Folha enrugada é sede. Folha mole e transparente é água demais

E nada de vaso sem furo!

Quantas você já perdeu? 😅👇
Salva pra consultar depois 📌`,
    hashtags: ['#suculentas', '#cactosesuculentas', '#comocuidardesuculentas', '#regadeplantas', '#plantasemcasa'],
  },
  {
    id: '2027-01-24-reel-limpar-folhas', tipo: 'reel',
    reel: { trilha: MARIMBA, cenas: [
      { selo: 'PASSO A PASSO', texto: 'Você já **limpou** as folhas da sua planta?', dur: 4, midia: [v(45780, 1), v(45778, 1)] },
      { texto: 'O pó **atrapalha** a luz de chegar na folha', dur: 4.2, midia: [v(376336, 0.5), foto('monstera')] },
      { texto: 'Pano macio e **úmido**, com a outra mão apoiando', dur: 4.6, midia: [v(45780, 5), v(45780, 8.5)] },
      { texto: 'Só água: **nada** de óleo ou maionese', dur: 4, midia: [v(45781, 3, 0.85), v(375223, 1)] },
      { texto: 'Há quanto tempo você **não limpa**? 👇', final: true, dur: 3.5, midia: [v(375241, 1)] },
    ] },
    legenda: `A folha da sua planta está com pó? Olha isso 🍃

O pó tampa a folha e diminui a luz que ela aproveita.

1️⃣ Umedeça um pano macio só com água
2️⃣ Apoie a folha por baixo com a outra mão
3️⃣ Passe de leve, da base até a ponta
4️⃣ Nada de óleo, leite ou maionese: deixam resíduo e juntam mais pó

Aproveite e olhe embaixo da folha: é lá que as pragas se escondem. Folha com pelinhos, como a da violeta, limpe com pincel seco.

Há quanto tempo você não limpa as suas? 👇
Salva pra consultar depois 📌`,
    hashtags: ['#plantas', '#limpezadefolhas', '#ficuselastica', '#cuidadoscomplantas', '#plantasdeinterior'],
  },
  {
    id: '2027-01-25-reel-hora-de-trocar-vaso', tipo: 'reel',
    reel: { trilha: LEVE, cenas: [
      { selo: 'SOS PLANTA', texto: '3 sinais de que a planta **pede** vaso novo', dur: 4.2, midia: [foto('troca-a'), v(375215, 2, 0.6)] },
      { texto: '1. Raiz **saindo** pelo furo ou dando voltas', dur: 4, midia: [foto('troca-raiz'), foto('troca-raiz2')] },
      { texto: '2. A água **passa direto** pela terra', dur: 3.6, midia: [v(76263, 13.2, 0.7)] },
      { texto: '3. Ela **parou** de crescer', dur: 3.2, midia: [foto('parada')] },
      { texto: 'Escolha um vaso só **2 a 4 cm** mais largo', dur: 4, midia: [foto('troca-c'), foto('troca-b')] },
      { texto: 'Qual a sua **está pedindo**? 👇', final: true, dur: 3.5, midia: [v(375248, 1, 0.7)] },
    ] },
    legenda: `Sua planta parou de crescer? Pode ser o vaso 🪴

Quando a raiz ocupa tudo, falta espaço para a terra e para a água.

1️⃣ Raiz saindo pelo furo ou dando voltas no vaso
2️⃣ A água da rega passa direto e a terra seca rápido demais
3️⃣ A planta parou de crescer mesmo com luz e rega certas

Na troca, escolha um vaso com furo e só 2 a 4 cm mais largo. Vaso grande demais segura água e apodrece a raiz.

Qual planta sua está pedindo vaso novo? 👇
Salva pra consultar depois 📌`,
    hashtags: ['#jardinagem', '#trocadevaso', '#vasodeplanta', '#replantio', '#jardinagemparainiciantes'],
  },

  // ---------- CARROSSÉIS ----------
  {
    id: '2027-01-19-ficha-espada', tipo: 'carrossel',
    slides: [
      { tipo: 'capa', selo: 'FICHA DA PLANTA', foto: F + 'espada.jpg', titulo: 'Espada-de-são-jorge: **difícil** de matar', texto: 'Se você não exagerar na água.' },
      { tipo: 'ficha', titulo: 'Espada-de-são-jorge', cientifico: 'Dracaena trifasciata (antiga Sansevieria)', linhas: [
        { rotulo: 'Luz', valor: 'De meia-sombra a sol da manhã' },
        { rotulo: 'Rega', valor: 'Só com a terra **toda seca**' },
        { rotulo: 'Onde', valor: 'Sala, quarto, entrada, varanda' },
        { rotulo: 'Pets', valor: 'Faz mal se mastigada: deixe longe' },
      ] },
      { tipo: 'item', numero: 1, titulo: 'Ela bebe pouco', texto: 'As folhas grossas guardam água. Em geral, uma rega a cada **2 ou 3 semanas** basta.' },
      { tipo: 'item', numero: 2, titulo: 'Base mole é alerta', texto: 'Folha mole na base é **água demais**. Tire do vaso, corte o que apodreceu e troque a terra.' },
      { tipo: 'item', numero: 3, titulo: 'Gosta de aperto', texto: 'Vive bem em **vaso justo**. Troque só quando as raízes estiverem empurrando o vaso.' },
      fim,
    ],
    legenda: `Espada-de-são-jorge: a planta pra quem vive esquecendo 🗡️🌿

Ela aguenta quase tudo, menos terra encharcada.

1️⃣ Luz: de meia-sombra a sol da manhã
2️⃣ Rega: só com a terra toda seca
3️⃣ Vaso: justo e com furo
4️⃣ Atenção: faz mal a cães e gatos se mastigada

Você tem a sua na entrada de casa? 👇
Salva pra consultar depois 📌`,
    hashtags: ['#plantasemcasa', '#espadadesaojorge', '#sansevieria', '#plantasfaceis', '#plantasdeapartamento'],
  },
  {
    id: '2027-01-20-sos-cochonilha', tipo: 'carrossel',
    slides: [
      { tipo: 'capa', selo: 'SOS PLANTA', foto: F + 'cochonilha.jpg', titulo: 'Algodãozinho **branco** na planta? É praga', texto: 'O nome é cochonilha. Veja como tirar.' },
      { tipo: 'item', numero: 1, titulo: 'Afaste das outras', texto: 'Ela passa de uma planta para outra. **Separe** a que está com praga hoje mesmo.' },
      { tipo: 'item', numero: 2, titulo: 'Teste o álcool', texto: 'Passe álcool 70 em **uma folha só** e espere 1 dia. Algumas plantas queimam.' },
      { tipo: 'item', numero: 3, titulo: 'Tire com cotonete', texto: 'Se a folha ficou bem, toque cada pontinho branco com cotonete e álcool, **longe do sol**.' },
      { tipo: 'item', numero: 4, titulo: 'Olhe os esconderijos', texto: 'Embaixo das folhas e **no encontro** da folha com o caule.' },
      { tipo: 'item', numero: 5, titulo: 'Repita toda semana', texto: 'Uma vez só não resolve: nascem outras. Continue até passar **algumas semanas** sem ver nenhuma.' },
      fim,
    ],
    legenda: `Pontinhos brancos que parecem algodão na planta? 🔍

É a cochonilha. Ela suga a seiva e enfraquece a planta, mas dá pra controlar em casa se for no começo.

1️⃣ Afaste a planta das outras
2️⃣ Teste álcool 70 em uma folha e espere 1 dia
3️⃣ Tire cada uma com cotonete, longe do sol
4️⃣ Olhe embaixo das folhas e no encontro com o caule
5️⃣ Repita toda semana

Já teve isso em alguma planta? Qual? 👇
Salva pra consultar depois 📌`,
    hashtags: ['#jardinagem', '#cochonilha', '#pragasdeplantas', '#plantadoente', '#cuidadoscomplantas'],
  },
  {
    id: '2027-01-21-passo-terra-para-vaso', tipo: 'carrossel',
    slides: [
      { tipo: 'capa', selo: 'PASSO A PASSO', foto: F + 'terra.jpg', titulo: 'A mistura de terra que **não encharca**', texto: 'Com 3 ingredientes fáceis de achar.' },
      { tipo: 'item', numero: 1, titulo: '2 partes de terra', texto: 'Terra vegetal ou substrato pronto. Terra **do quintal** pura endurece no vaso.' },
      { tipo: 'item', numero: 2, titulo: '1 parte de húmus', texto: 'Húmus de minhoca **alimenta** a planta aos poucos.' },
      { tipo: 'item', numero: 3, titulo: '1 parte que drena', texto: 'Perlita ou areia grossa **de construção lavada**. Nunca areia de praia, que tem sal.' },
      { tipo: 'item', numero: 4, titulo: 'Faça o teste', texto: 'Molhe e aperte na mão. Deve formar um bolinho que **se desfaz** ao toque.' },
      { tipo: 'final', titulo: 'Salve para não esquecer', texto: 'Para cactos e suculentas, dobre a parte que drena.' },
    ],
    legenda: `A terra do seu vaso vira barro quando molha? 🪴

Essa mistura serve pra maioria das plantas de dentro de casa:

1️⃣ 2 partes de terra vegetal ou substrato
2️⃣ 1 parte de húmus de minhoca
3️⃣ 1 parte de perlita ou areia grossa lavada
4️⃣ Teste: molhe e aperte. O bolinho tem que se desfazer ao toque

Para cactos e suculentas, dobre a parte que drena. Orquídea é diferente: ela vai em casca de pinus, não em terra.

Você mistura a sua ou usa pronta? 👇
Salva pra consultar depois 📌`,
    hashtags: ['#jardinagem', '#substrato', '#terraparavasos', '#humusdeminhoca', '#jardinagemparainiciantes'],
  },
  {
    id: '2027-01-22-canto-temperos-janela', tipo: 'carrossel',
    slides: [
      { tipo: 'capa', selo: 'PRA CADA CANTO', foto: F + 'temperos.jpg', titulo: '5 temperos para a **janela** da cozinha' },
      { tipo: 'item', numero: 1, titulo: 'Manjericão', texto: 'Quer bastante sol. Corte as **pontas com flor** para ele continuar dando folha.' },
      { tipo: 'item', numero: 2, titulo: 'Cebolinha', texto: 'Corte a uns 3 cm da terra e ela **brota de novo**.' },
      { tipo: 'item', numero: 3, titulo: 'Salsinha', texto: 'Aceita um pouco menos de sol. Tire sempre os **talos de fora** primeiro.' },
      { tipo: 'item', numero: 4, titulo: 'Hortelã', texto: 'Gosta de terra úmida e se espalha muito. Deixe **sozinha no vaso**.' },
      { tipo: 'item', numero: 5, titulo: 'Alecrim', texto: 'Muito sol e pouca água. **Não plante junto** com a hortelã: um quer seco, o outro úmido.' },
      { tipo: 'final', titulo: 'Salve para não esquecer', texto: 'A janela precisa pegar pelo menos 4 horas de sol por dia.' },
    ],
    legenda: `Tempero fresco sem sair da cozinha 🌿

Com uma janela que pegue pelo menos 4 horas de sol, dá pra ter:

1️⃣ Manjericão: bastante sol, corte as flores
2️⃣ Cebolinha: corte e ela brota de novo
3️⃣ Salsinha: aceita um pouco menos de sol
4️⃣ Hortelã: terra úmida e vaso só dela
5️⃣ Alecrim: muito sol e pouca água

Qual desses não pode faltar na sua comida? 👇
Salva pra consultar depois 📌`,
    hashtags: ['#hortaemcasa', '#hortaemapartamento', '#temperosfrescos', '#manjericao', '#plantasemcasa'],
  },
  {
    id: '2027-01-23-mito-casca-de-ovo', tipo: 'carrossel',
    slides: [
      { tipo: 'capa', selo: 'MITO OU VERDADE', foto: F + 'casca-ovo.jpg', titulo: 'Casca de ovo **aduba** a planta?' },
      { tipo: 'item', numero: 1, titulo: 'Tem cálcio? Verdade', texto: 'A casca é quase toda **carbonato de cálcio**.' },
      { tipo: 'item', numero: 2, titulo: 'Age rápido? Mito', texto: 'Em pedaços, ela demora **anos** para se desfazer na terra.' },
      { tipo: 'item', numero: 3, titulo: 'Substitui adubo? Mito', texto: 'Quase não tem nitrogênio, fósforo e potássio, que é o que a planta **mais usa**.' },
      { tipo: 'item', numero: 4, titulo: 'O melhor jeito de usar', texto: 'Lave, seque e bata até virar **pó fino**. Misture na terra ou jogue na composteira.' },
      fim,
    ],
    legenda: `Casca de ovo no vaso: funciona ou é mito? 🥚

Veredito: ajuda pouco e bem devagar. Não conte com ela como adubo.

1️⃣ Tem cálcio? Verdade
2️⃣ Age rápido? Mito: em pedaços, demora anos
3️⃣ Substitui o adubo? Mito: falta nitrogênio, fósforo e potássio
4️⃣ Jeito certo: lavada, seca e batida até virar pó

Você joga casca de ovo nas plantas? 👇
Salva pra consultar depois 📌`,
    hashtags: ['#plantas', '#cascadeovo', '#adubocaseiro', '#mitoouverdade', '#compostagem'],
  },
  {
    id: '2027-01-24-canto-casa-com-pet', tipo: 'carrossel',
    slides: [
      { tipo: 'capa', selo: 'PRA CADA CANTO', foto: F + 'pet.jpg', titulo: '5 plantas para quem tem **gato** ou cachorro', texto: 'Nenhuma delas é tóxica para eles.' },
      { tipo: 'item', numero: 1, titulo: 'Samambaia-americana', texto: 'Gosta de ar úmido e **luz indireta**. Fica linda pendurada.' },
      { tipo: 'item', numero: 2, titulo: 'Clorofito (gravatinha)', texto: 'Cresce fácil e solta **mudinhas** penduradas. Os gatos adoram brincar com ele.' },
      { tipo: 'item', numero: 3, titulo: 'Calathea', texto: 'Folhas desenhadas que se **mexem** ao longo do dia. Terra levemente úmida.' },
      { tipo: 'item', numero: 4, titulo: 'Peperômia', texto: 'Pequena, boa para **prateleira**. Regue quando a terra secar por cima.' },
      { tipo: 'item', numero: 5, titulo: 'Palmeira-areca', texto: 'Enche um canto da sala. Quer **bastante claridade**.' },
      { tipo: 'final', titulo: 'Salve para não esquecer', texto: 'Mesmo não sendo tóxica, folha demais pode dar enjoo. Se o pet passar mal, procure o veterinário.' },
    ],
    legenda: `Dá pra ter planta e pet na mesma casa? Dá sim 🐱🐶

Estas 5 não são tóxicas para cães e gatos:

1️⃣ Samambaia-americana
2️⃣ Clorofito (gravatinha)
3️⃣ Calathea
4️⃣ Peperômia
5️⃣ Palmeira-areca

Mesmo assim, se ele comer muita folha pode ter enjoo. Passou mal? Procure o veterinário. E confira sempre o nome da planta na hora de levar pra casa, porque o nome popular muda de região pra região.

Seu pet mexe nas plantas? Conta aqui 👇
Salva pra consultar depois 📌`,
    hashtags: ['#plantasemcasa', '#plantaspetfriendly', '#gatoseplantas', '#clorofito', '#plantasdeinterior'],
  },
  {
    id: '2027-01-25-erro-na-hora-de-adubar', tipo: 'carrossel',
    slides: [
      { tipo: 'capa', selo: 'ERRO COMUM', foto: F + 'adubo.jpg', titulo: '5 erros na hora de **adubar**' },
      { tipo: 'item', numero: 1, titulo: 'Pôr a mais', texto: 'Dose maior **queima a raiz**. Siga a embalagem. Na dúvida, use metade.' },
      { tipo: 'item', numero: 2, titulo: 'Adubar terra seca', texto: 'Regue **antes**. Adubo em raiz seca machuca.' },
      { tipo: 'item', numero: 3, titulo: 'Adubar planta doente', texto: 'Raiz podre não aproveita adubo. Primeiro **descubra a causa**, depois adube.' },
      { tipo: 'item', numero: 4, titulo: 'Logo depois da troca', texto: 'Trocou de vaso? Espere **umas 4 semanas** para as raízes se ajeitarem.' },
      { tipo: 'item', numero: 5, titulo: 'Nunca adubar', texto: 'A terra do vaso se esgota. Adube enquanto a planta está **soltando folhas novas**.' },
      fim,
    ],
    legenda: `Adubou e a planta piorou? Pode ser um destes erros 😬

Adubo ajuda muito, mas na hora errada machuca a raiz.

1️⃣ Pôr mais do que a embalagem manda
2️⃣ Adubar com a terra seca
3️⃣ Adubar planta doente
4️⃣ Adubar logo depois de trocar de vaso
5️⃣ Nunca adubar

Qual desses você já cometeu? 👇
Salva pra consultar depois 📌`,
    hashtags: ['#jardinagem', '#adubacao', '#aduboparaplantas', '#cuidadoscomplantas', '#jardinagemparainiciantes'],
  },
];

const atualizar = process.argv.includes('--atualizar');
let n = 0;
posts.forEach((p, i) => {
  const ja = fila.posts.find((x) => x.id === p.id);
  if (ja) {
    if (atualizar && ja.status === 'pendente') { Object.assign(ja, p); n++; }
    return;
  }
  // data provisoria, depois de tudo que ja esta na fila; ferramentas/remarcar.mjs define a real
  fila.posts.push({ ...p, quando: `2027-02-${String((i % 7) + 1).padStart(2, '0')}T12:00:00-03:00`, status: 'pendente' });
  n++;
});
fila.posts.sort((a, b) => a.quando.localeCompare(b.quando));
fs.writeFileSync(ARQ, JSON.stringify(fila, null, 2) + '\n', 'utf8');
console.log(`${n} post(s) adicionados ou atualizados. Fila: ${fila.posts.length}.`);
