# Francis Tattoo Studio

Site oficial do estúdio Francis Tattoo — tatuagens fine line, botânico e ornamental em Curitiba, Brasil.

🔗 [francistattoo.com.br](https://francistattoo.com.br/)

## Sobre

Landing page + blog bilíngue (PT/ES) focado em conversão via WhatsApp e SEO local.

## Stack

- HTML / CSS / JS puro — sem framework, sem build step
- Deploy no [Cloudflare](https://cloudflare.com)
- Conteúdo bilíngue: `/` (PT) e `/es` (ES)

## Estrutura

```
├── index.html          # página principal
├── styles.css
├── script.js
├── blog/                # posts em português
├── es/                  # versão em espanhol
├── sitemap.xml
├── _headers
└── _redirects
```

## Rodando localmente

```bash
npx serve .
```

## Deploy

Push para `main` faz deploy automático no Cloudflare (Workers, `wrangler.jsonc`).
