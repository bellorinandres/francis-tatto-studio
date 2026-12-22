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

## Flash day

`flash.json` controla el flash del mes y el aviso previo (una sola edición por mes):

- `fecha`: día del flash (`AAAA-MM-DD`, hora de Brasil). Desde `aviso_dias` días antes (por defecto 5) y hasta ese día aparece un aviso fino en todas las páginas.
- `aviso_estilo`: `barra` (franja fina), `tarjeta` (tarjeta clara con sello 1/1) o `pastilla` (botón flotante abajo). Para ver cómo queda antes de la fecha, usar `?preview`.
- `tema`: título en `pt` y `es`.
- Diseño del recuadro de arriba de `/flash/`: atributo `data-estilo` de `<section class="flash-hero">` en `flash/index.html` y `es/flash/index.html` (`claro`, `oro` o `dividido`). Para probar los diseños con un selector, abrir `/flash/?preview` (o cualquier página con `?preview`): cambia el recuadro y el aviso en vivo y muestra qué valor quedó elegido.
- `desenhos`: lista de `{ "n": 1, "src": "/assets/flash/AAAA-MM/flash-01.webp", "w": 600, "h": 750, "reservado": false }`. Con la lista vacía la página muestra "los diseños serán liberados en la fecha prevista". Poner `reservado: true` a medida que se vendan. Antes de la fecha los botones dicen "Abre el dd/mm".
- Páginas: `/flash/` y `/es/flash/`. Llevan `noindex` y no están en el sitemap hasta que haya diseños: al publicarlos, quitar el meta `robots` y añadirlas a `sitemap.xml`.

## Rodando localmente

```bash
npx serve .
```

## Deploy

Push para `main` faz deploy automático no Cloudflare (Workers, `wrangler.jsonc`).
