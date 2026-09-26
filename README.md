# Modini Planejados — site

Site de www.modiniplanejados.com.br (marcenaria de móveis planejados em Louveira/SP), em Next.js 16,
com blog ligado ao OutBox CMS. Réplica do site anterior (GreatPages): mesmos textos, logo, cores
(azul-marinho #10223F, dourado #D59D4A, creme #FDEFAA), fonte Montserrat e links dos botões
(https://wa.link/tbzgm2), com diagramação e movimento revistos.

- Identidade e textos: `src/site.config.ts`
- Home: `src/app/page.tsx` + estilos em `src/app/modini.css`
- Fotos da galeria: `src/content/galeria.ts` e `public/img/galeria`
- O blog se conecta ao CMS pelo domínio: basta `modiniplanejados.com.br` estar cadastrado no OutBox CMS.

## Variáveis de ambiente

Os valores ficam no OutBox CMS, na página do site do cliente.

| Variável | Onde pegar |
| --- | --- |
| `OUTBOX_SITE_KEY` | Chave pública do site (`pk_...`) |
| `OUTBOX_WEBHOOK_SECRET` | Segredo do webhook do site |
| `SITE_URL` | Domínio de produção, sem barra no fim (`https://www.cliente.com.br`) |
| `OUTBOX_API_URL` | Só se a API não for `https://cms.outboxgroup.com.br/api/v1` |

Sem as variáveis, o site funciona: o blog aparece vazio e o build passa.

## Publicar no Easypanel

1. Crie um App a partir do repositório (build pelo `Dockerfile`).
2. Em **Environment**, preencha as 3 variáveis acima.
3. Em **Domains**, aponte o domínio do cliente para a **porta 3000**.
4. O healthcheck usa `/api/health`.
5. No OutBox CMS, na página do site: plataforma **API**, URL do site igual ao domínio, caminho do blog `/blog` e **URL do webhook** `https://<domínio>/api/outbox/revalidate`. Use o botão de teste do webhook: a resposta deve ser `Webhook recebido. A assinatura confere.`

## Como o conteúdo chega ao site

- `src/lib/outbox.ts` busca a API com cache marcado (`outbox-posts`) e revalidação de 5 minutos.
- Ao publicar, atualizar ou despublicar no CMS, o webhook (`POST /api/outbox/revalidate`) confere a assinatura HMAC (`X-OutBox-Signature: sha256=...`) e limpa o cache do blog, do artigo, da Home, do sitemap, do RSS e do llms.txt.
- Se a API estiver fora do ar, as páginas mostram o estado vazio em vez de quebrar.

## O que já vem pronto para SEO e GEO

- Artigo com resposta rápida, pontos principais, índice, FAQ, fontes, autor com credenciais, datas de publicação e atualização, trilha de navegação e artigos relacionados.
- Metadados completos (title, description, canonical, Open Graph, Twitter, datas do artigo) e JSON-LD do CMS, mais Organization/LocalBusiness e WebSite no site todo.
- `/sitemap.xml`, `/robots.txt` (libera os robôs de IA), `/llms.txt`, `/llms-full.txt`, `/feed.xml` e o arquivo de verificação do IndexNow (`/<chave>.txt`, respondido com a chave do CMS).
- Robôs de IA recebem o HTML completo, com os metadados no `<head>` (`htmlLimitedBots` no `next.config.ts`).

## Estrutura

```
src/site.config.ts          identidade do cliente (o único arquivo a editar)
src/lib/outbox.ts           cliente da Content API (server-only)
src/app/page.tsx            Home
src/app/{sobre,servicos,contato}/page.tsx
src/app/blog/page.tsx       lista, categorias, busca e paginação
src/app/blog/[slug]/page.tsx artigo
src/app/api/outbox/revalidate/route.ts  webhook do CMS
src/app/{sitemap,robots}.ts, llms.txt, llms-full.txt, feed.xml, og.png
```

## Comandos

```bash
npm run dev     # desenvolvimento
npm run lint
npm run build   # produção (output standalone)
npm start
```
