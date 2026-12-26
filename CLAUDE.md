# Francis Tattoo Studio

Sitio estático del estudio de tatuajes de Francis en Curitiba (francistattoo.com.br): landing y blog bilingüe. HTML, CSS y JS puros, sin framework ni paso de build. Detalle de estructura en `README.md`.

## Idioma
- Con Andres: español.
- Contenido del sitio: portugués de Brasil en la raíz y `blog/`, español en `es/`. Una página nueva o un cambio de texto se hace en ambas versiones.

## Trabajo
- Vista previa local: `npx serve .`
- Un push a `main` despliega solo en Cloudflare (Worker `francistattoo`, `wrangler.jsonc`). Lo que no deba publicarse va en `.assetsignore`. No hacer push ni desplegar sin que Andres lo pida.
- Al agregar o quitar una página del blog, actualizar `sitemap.xml` y el índice del blog (`blog/index.html`, `es/blog/`).

## Datos de contacto (`perfil.json`)
- `perfil.json` es la fuente única: WhatsApp, TikTok, Instagram, Maps y los botones de `/links/`. Tras editarlo: `node scripts/sync-perfil.mjs` (propaga a `script.js`, las home, los 404 y el HTML inicial de `/links/`). El hook de git `pre-commit` corre `--check` y bloquea el commit si hay desfase (el hook es local: en otra máquina copiarlo desde `.git/hooks/pre-commit`).
- Instagram o Maps vacíos = el botón no aparece.

## Restricciones
- `_headers` define una Content-Security-Policy estricta (`style-src 'self'`, `script-src` solo propio y Google Tag Manager). No usar estilos ni scripts en línea: van en `styles.css` y `script.js`. Un origen externo nuevo exige actualizar la política en `_headers`.
- `assets/fonts/` y `assets/trabalho-*` se sirven con caché inmutable de un año: para reemplazar uno, usar un nombre de archivo nuevo.

## Detalles visuales

Efectos y patrones aprobados por Andres: `../../afWebStudio/.claude/skills/crear-demo/efectos.md` (ver la sección sobre este sitio: la CSP no permite estilos en línea). Proponer antes de aplicar.
