# Site Moby Cell

Site institucional estático (HTML/CSS/JS, sem framework) para atrair clientes por Google Pesquisa, Maps e Google Ads.

- `scripts/build.mjs` gera todas as páginas em `public/` (`node scripts/build.mjs`). Todo o texto está nesse arquivo.
- `public/assets/js/config.js`: WhatsApp, endpoint de leads e IDs do Google (GA4 / Ads). Vazio = recurso desligado.
- `supabase/`: migração da tabela `site_leads` e Edge Function `site-lead` (formulário → Moby Control).
- Deploy: Vercel (`vercel.json`, saída em `public/`). Sem comando de build: o HTML gerado fica versionado.

## Galeria e Instagram
- Fotos e vídeo em `public/assets/img/galeria/` (WebP e MP4 leves). Textos e legendas ficam em `PHOTO`/`VIDEO` no `scripts/build.mjs`.
- A galeria e o bloco do Instagram da página inicial ficam entre os marcadores `<!--GALERIA:start-->` e `<!--INSTAGRAM:start-->` em `public/index.html`; o build regera só o que está entre eles.
- Posts do Instagram: cole os links (`https://www.instagram.com/p/...` ou `/reel/...`, até 6) em `public/assets/data/instagram.json`. Os posts só carregam depois do clique do visitante (ou de ter aceitado cookies).

## Regras de conteúdo (dossiê Moby Cell v2.0)
Sem preços de impressão/xerox/plastificação; sem camisetas; notebooks e PCs somente formatação; nada de promessas de prazo, garantia ou horário não confirmados; sem dados financeiros internos.
