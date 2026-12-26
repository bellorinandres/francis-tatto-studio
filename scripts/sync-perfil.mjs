// Propaga perfil.json a los archivos que lo repiten (HTML inicial de /links/, CONFIG de script.js,
// teléfono y TikTok de las home, enlaces wa.me de los 404). Uso: node scripts/sync-perfil.mjs [--check]
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';

const check = process.argv.includes('--check');
const p = JSON.parse(readFileSync('perfil.json', 'utf8'));
const wa = p.whatsapp.replace(/\D/g, '');
const tt = p.tiktok.replace(/^@/, '');
const local = wa.replace(/^55/, ''); // 41999006265
const visible = `${local.slice(0, 2)} ${local.slice(2, -4)}-${local.slice(-4)}`; // 41 99900-6265
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

const urls = {
  whatsapp: `https://wa.me/${wa}`,
  tiktok: tt && `https://www.tiktok.com/@${tt}`,
  instagram: p.instagram && `https://www.instagram.com/${p.instagram.replace(/^@/, '')}`,
  maps: p.maps,
};
const botones = p.links.flatMap((l) => {
  const url = l.tipo === 'url' ? l.url.pt : urls[l.tipo];
  if (!url || (l.hasta && Date.now() >= Date.parse(l.hasta))) return [];
  const ext = /^https?:/.test(url) ? ' target="_blank" rel="noopener"' : '';
  const cls = 'btn' + (l.destacado ? ' btn-primary' : '');
  return [`        <a class="${cls}" href="${esc(url)}"${ext}>${esc(l.texto.pt)}</a>`];
});

const reglas = {
  'script.js': [[/whatsapp: '\d+'/, `whatsapp: '${wa}'`], [/tiktok: '@[^']+'/, `tiktok: '@${tt}'`]],
  'index.html': [[/"telephone": "\+\d+"/, `"telephone": "+${wa}"`], [/tiktok\.com\/@[\w.]+/g, `tiktok.com/@${tt}`], [/>\d{2} \d{4,5}-\d{4}</g, `>${visible}<`]],
  'es/index.html': [[/"telephone": "\+\d+"/, `"telephone": "+${wa}"`], [/tiktok\.com\/@[\w.]+/g, `tiktok.com/@${tt}`], [/>\d{2} \d{4,5}-\d{4}</g, `>${visible}<`]],
  'privacidade/index.html': [[/wa\.me\/\d+/g, `wa.me/${wa}`], [/\(\d{2}\) \d{4,5}-\d{4}/g, visible.replace(/^(\d{2})/, '($1)')]],
  'es/privacidad/index.html': [[/wa\.me\/\d+/g, `wa.me/${wa}`], [/\(\d{2}\) \d{4,5}-\d{4}/g, visible.replace(/^(\d{2})/, '($1)')]],
  '404.html': [[/wa\.me\/\d+/g, `wa.me/${wa}`]],
  'es/404.html': [[/wa\.me\/\d+/g, `wa.me/${wa}`]],
  'links/index.html': [
    [/(<!-- links:start -->\n)[\s\S]*?(\n\s*<!-- links:end -->)/, `$1${botones.join('\n')}$2`],
    [/(id="links-sub">)[^<]*/, `$1${esc(p.descripcion.pt)}`],
  ],
};

let desfasados = 0;
const paginas = readdirSync('.', { recursive: true }).filter((f) => f.endsWith('.html') && !f.startsWith('node_modules'));
if (urls.instagram) for (const f of paginas)
  (reglas[f] ??= []).push([/https:\/\/www\.instagram\.com\/[\w.]+/g, urls.instagram]);

for (const [file, subs] of Object.entries(reglas)) {
  const antes = readFileSync(file, 'utf8');
  const despues = subs.reduce((s, [re, rep]) => s.replace(re, rep), antes);
  if (despues === antes) continue;
  desfasados++;
  console.log((check ? 'desactualizado: ' : 'actualizado: ') + file);
  if (!check) writeFileSync(file, despues);
}
if (check && desfasados) { console.error('Corre: node scripts/sync-perfil.mjs'); process.exit(1); }
if (!desfasados) console.log('todo sincronizado');
