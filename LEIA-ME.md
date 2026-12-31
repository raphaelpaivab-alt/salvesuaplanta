# Salve Sua Planta (@salvesuaplanta) — Instagram automático

Publica carrosséis, Reels e Stories no horário marcado, responde os comentários e te avisa no Telegram. Roda no GitHub, com o seu PC desligado.

## Como funciona

| Onde | O quê | Quando |
|---|---|---|
| **Seu PC** (sessão com o Claude) | Cria o conteúdo da semana, gera as imagens (`node src/render.js`) e os Reels (Máquina de Criativos) e envia para o GitHub | 1x por semana |
| **GitHub** | Publica o que venceu na fila (`conteudo/fila.json`) | a cada 30 min |
| **GitHub** | Responde os comentários, esconde spam e te avisa do resto | de hora em hora, das 8h às 22h |

## Travas antes de cada publicação

- A legenda tem que ter até 2.200 caracteres, até 30 hashtags e nenhum link
- Nenhum termo proibido da `marca.json` (promessa de cura, "compre", "promoção"… a venda só entra na fase do grupo)
- Arquivos presentes e endereço público respondendo
- Post atrasado mais de 6h é pulado
- Falhou 3 vezes → para e te avisa
- Pausa geral: variável `PAUSADO = sim` no GitHub

## Respostas de comentários

- Spam óbvio (links, "renda extra"…) é escondido sem gastar IA
- O Claude decide: responder, ignorar, esconder ou **mandar para você** (reclamação, parceria, intoxicação de pet ou criança, dúvida incerta)
- No máximo 25 respostas por rodada, com intervalo de 4 a 10 s entre elas; nunca põe link nem indica produto

## Formato da fila (`conteudo/fila.json`)

```json
{ "id": "2027-01-05-erros", "tipo": "carrossel", "quando": "2027-01-05T12:00:00-03:00",
  "status": "pendente", "slides": [ { "tipo": "capa", "titulo": "..." }, ... ],
  "legenda": "...", "hashtags": ["#..."] }
```

Tipos: `carrossel` · `foto` · `story` · `reel` (com `"video": "media/<id>/video.mp4"` e `"capa"` opcional).
Slides: `capa`, `item`, `final`, `story`. Use `**palavra**` para destacar em laranja.

## Comandos

```
node src/render.js              # gera as imagens que faltam
node src/publicar.js --checar   # confere a fila inteira
node src/comentarios.js --simular
```
