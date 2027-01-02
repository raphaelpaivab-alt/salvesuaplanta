# TikTok: gravação da demonstração e pedido de revisão

O portal do TikTok só aceita o pedido de revisão com **um vídeo de demonstração** mostrando o app funcionando no modo de teste (Sandbox). São 2 gravações curtas. Podem ser 2 arquivos separados, o portal aceita até 5.

## Antes de gravar (uma vez)

No app do TikTok, deixe a conta **privada** só durante a gravação: Perfil → ☰ → Configurações e privacidade → Privacidade → **Conta privada: ligada**.
Sem isso, o TikTok recusa a publicação direta no modo de teste. Depois da gravação, desligue de novo.

## Gravação 1: no computador (cerca de 40 s)

Grave a tela com **Win + Alt + R** (gravador do Windows; aperte de novo para parar. O vídeo vai para Vídeos → Capturas).

1. Abra no navegador: https://raphaelpaivab-alt.github.io/salvesuaplanta/tiktok.html
2. Clique em **Conectar com o TikTok**.
3. Na tela do TikTok, mostre as permissões (perfil, rascunho, publicar) e clique em **Continuar**.
4. Volte na página: aparece **"✅ Conta conectada"**.
5. Me avise aqui no chat. Com a gravação ainda rodando, eu envio 1 vídeo como rascunho e publico 1 vídeo direto, e a janela do terminal mostra `SEND_TO_USER_INBOX` e `PUBLISH_COMPLETE`.

## Gravação 2: no celular (cerca de 20 s)

Use a gravação de tela do celular.

1. Abra o TikTok → **Caixa de entrada / Notificações**: mostre o aviso do rascunho recebido e abra o vídeo.
2. Vá ao **Perfil**: mostre o vídeo publicado direto pelo app.
3. Pare a gravação.

Depois, desligue a conta privada e me mande os dois vídeos (ou salve na pasta `D:\insta-jardinagem\demo\`). Eu anexo no portal e envio para a revisão.

---

## Texto do pedido de revisão (vai em inglês, como o TikTok pede)

Campo "Explain how each product and scope works within your app":

> Salve Sua Planta is an internal publishing tool for our own gardening-tips brand (@salvesuaplanta). We create short vertical videos with gardening tips and publish them on our own accounts.
>
> Login Kit (user.info.basic): the account owner connects the TikTok account once on our website (raphaelpaivab-alt.github.io/salvesuaplanta/tiktok.html). We use the open id and display name only to confirm which account is connected.
>
> Content Posting API, Upload (video.upload): each new tip video is sent to the creator's TikTok inbox as a draft, so the creator can review, edit the caption and post it in the TikTok app.
>
> Content Posting API, Direct Post (video.publish): for videos already approved by the creator, the tool publishes the video directly to the connected profile with the caption and hashtags written by the creator, following the privacy options returned by creator_info.
>
> The tool only posts content we own to the account that authorized it. No data from other users is collected. The demo video shows the full flow in Sandbox: connecting the account, the authorization screen, a draft arriving in the TikTok inbox and a direct post appearing on the profile.

## O que já está pronto

- App "Salve Sua Planta" criado, com ícone, descrição, categoria, site verificado e links de termos e privacidade.
- Sandbox com Login Kit, Content Posting (rascunho e publicação direta) e a conta @salvesuaplanta como conta de teste.
- Script `src/tiktok.js`: envia como rascunho (padrão) ou publica direto (`--direto`).
