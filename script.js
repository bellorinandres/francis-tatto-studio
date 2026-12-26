(() => {
  const CONFIG = {
    whatsapp: '5541999006265',
    tiktok: '@francistattoo_',
  };

  const isES = document.documentElement.lang.toLowerCase().startsWith('es');
  const T = isES
    ? {
        greeting: '¡Hola, Francis! Vengo desde la web y quería reservar un tatuaje.',
        idea: 'Idea', place: 'Zona del cuerpo', size: 'Tamaño aproximado', unit: 'cm',
        refs: 'Referencias', first: 'Primer tatuaje', yes: 'sí', no: 'no',
      }
    : {
        greeting: 'Oi, Francis! Vim pelo site e queria agendar uma tatuagem.',
        idea: 'Ideia', place: 'Local do corpo', size: 'Tamanho aproximado', unit: 'cm',
        refs: 'Referências', first: 'Primeira tatuagem', yes: 'sim', no: 'não',
      };

  const numero = CONFIG.whatsapp.replace(/\D/g, '');
  const whatsappUrl = 'https://wa.me/' + numero;
  const tiktokUrl = 'https://www.tiktok.com/@' + CONFIG.tiktok.replace(/^@/, '');

  document.querySelectorAll('#tiktok-link, #tiktok-link-footer').forEach((el) => {
    el.href = tiktokUrl;
    if (el.id === 'tiktok-link-footer' && !el.querySelector('svg')) el.textContent = 'TikTok ' + CONFIG.tiktok;
  });
  document.querySelectorAll('#whatsapp-link, #whatsapp-link-footer, #whatsapp-link-float').forEach((el) => {
    el.href = whatsappUrl;
  });

  // Medición GA4: clic a WhatsApp, por enlace directo y por envío del formulario
  const track = (where) => {
    if (typeof gtag === 'function') gtag('event', 'whatsapp_click', { link_location: where, language: isES ? 'es' : 'pt' });
  };
  document.querySelectorAll('#whatsapp-link, #whatsapp-link-footer, #whatsapp-link-float').forEach((el) => {
    el.addEventListener('click', () => track(el.id.replace('whatsapp-link', '').replace(/^-/, '') || 'contacto'));
  });

  const navToggle = document.getElementById('nav-toggle');
  const abrirMenu = (open) => navToggle?.setAttribute('aria-expanded', String(open));
  const menuAbierto = () => navToggle?.getAttribute('aria-expanded') === 'true';
  navToggle?.addEventListener('click', () => abrirMenu(!menuAbierto()));
  document.querySelectorAll('.nav-links a').forEach((el) => el.addEventListener('click', () => abrirMenu(false)));
  // Escape cierra el menú móvil y devuelve el foco al botón
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menuAbierto()) { abrirMenu(false); navToggle.focus(); }
  });

  const form = document.getElementById('agenda-form');
  const simBtn = document.getElementById('fr-primeira-sim');
  const naoBtn = document.getElementById('fr-primeira-nao');
  let primeira = null;

  if (form && simBtn && naoBtn) {
  simBtn.addEventListener('click', () => {
    primeira = true;
    simBtn.setAttribute('aria-pressed', 'true');
    naoBtn.setAttribute('aria-pressed', 'false');
  });
  naoBtn.addEventListener('click', () => {
    primeira = false;
    naoBtn.setAttribute('aria-pressed', 'true');
    simBtn.setAttribute('aria-pressed', 'false');
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nome = document.getElementById('fr-nome').value.trim();
    const quando = document.getElementById('fr-quando').value.trim();
    const ideia = document.getElementById('fr-ideia').value.trim();
    const local = document.getElementById('fr-local').value.trim();
    const tamanho = document.getElementById('fr-tam').value.trim();
    const referencia = document.getElementById('fr-ref').value.trim();

    const linhas = [T.greeting];
    if (nome) linhas.push((isES ? 'Nombre' : 'Nome') + ': ' + nome);
    if (ideia) linhas.push(T.idea + ': ' + ideia);
    if (local) linhas.push(T.place + ': ' + local);
    const bairro = document.getElementById('fr-bairro')?.value;
    if (bairro) linhas.push((isES ? 'Barrio' : 'Bairro') + ': ' + bairro);
    if (tamanho) linhas.push(T.size + ': ' + tamanho + ' ' + T.unit);
    if (referencia) linhas.push(T.refs + ': ' + referencia);
    if (quando) linhas.push((isES ? 'Fecha/horario preferido' : 'Data/horário preferido') + ': ' + quando);
    if (primeira !== null) linhas.push(T.first + ': ' + (primeira ? T.yes : T.no));

    const mensagem = linhas.join('\n');
    track('formulario');
    window.open(whatsappUrl + '?text=' + encodeURIComponent(mensagem), '_blank');
  });
  }
})();

// Título del hero que se escribe letra por letra. Las letras ya ocupan su sitio (solo opacidad): nada se mueve.
// Portafolio: ampliar la foto al tocar y botón de WhatsApp con mensaje listo
(() => {
  const es = document.documentElement.lang.toLowerCase().startsWith('es');
  const cta = document.getElementById('whatsapp-link-portfolio');
  if (cta) {
    // mismo número que CONFIG.whatsapp: se toma del enlace ya armado arriba
    const base = document.getElementById('whatsapp-link-float');
    if (base) cta.href = base.href.split('?')[0] + '?text=' + encodeURIComponent(es
      ? '¡Hola, Francis! Vi tu portafolio en la web y quiero algo así.'
      : 'Oi, Francis! Vi seu portfólio no site e quero algo assim.');
    cta.addEventListener('click', () => {
      if (typeof gtag === 'function') gtag('event', 'whatsapp_click', { link_location: 'portfolio', language: es ? 'es' : 'pt' });
    });
  }

  const photos = document.querySelectorAll('.plate-portfolio img');
  if (!photos.length || typeof HTMLDialogElement !== 'function') return;
  const dialog = document.createElement('dialog');
  dialog.className = 'zoom';
  const big = document.createElement('img');
  big.alt = '';
  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'zoom-close';
  close.textContent = '×';
  close.setAttribute('aria-label', es ? 'Cerrar' : 'Fechar');
  const cap = document.createElement('p');
  cap.className = 'zoom-cap';
  dialog.append(close, big, cap);
  let group = [];
  let cur = 0;
  const show = (i) => {
    cur = (i + group.length) % group.length;
    big.src = group[cur].src;
    big.alt = group[cur].alt;
    cap.textContent = group[cur].alt;
  };
  const nav = (dir, label, text) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'zoom-nav zoom-' + dir;
    b.textContent = text;
    b.setAttribute('aria-label', label);
    b.addEventListener('click', (e) => { e.stopPropagation(); show(cur + (dir === 'next' ? 1 : -1)); });
    return b;
  };
  const multi = !document.querySelector('.promo-grid');
  if (multi) dialog.append(nav('prev', es ? 'Anterior' : 'Anterior', '‹'), nav('next', es ? 'Siguiente' : 'Próxima', '›'));
  close.addEventListener('click', (e) => { e.stopPropagation(); dialog.close(); });
  dialog.addEventListener('keydown', (e) => {
    if (!multi || group.length < 2) return;
    if (e.key === 'ArrowRight') show(cur + 1);
    if (e.key === 'ArrowLeft') show(cur - 1);
  });
  let zcta = null; // en la promo, el desenho ampliado trae su botón de reserva
  if (document.querySelector('.promo-grid')) {
    dialog.classList.add('zoom-promo');
    zcta = document.createElement('a');
    zcta.className = 'zoom-cta';
    zcta.target = '_blank';
    zcta.rel = 'noopener';
    dialog.append(zcta);
  }
  document.body.append(dialog);
  dialog.addEventListener('click', () => dialog.close()); // tocar en cualquier lugar cierra

  photos.forEach((img) => {
    const open = document.createElement('button');
    open.type = 'button';
    open.className = 'zoom-open';
    open.setAttribute('aria-label', 'Ampliar: ' + img.alt);
    img.replaceWith(open);
    open.append(img);
    open.addEventListener('click', () => {
      if (img.closest('.promo-item') && typeof gtag === 'function') gtag('event', 'promo_design', { design: (img.src.match(/tatuagem-(\d+)/) || [])[1], language: es ? 'es' : 'pt' });
      if (zcta) {
        const n = (img.src.match(/tatuagem-(\d+)/) || [])[1];
        const wa = document.getElementById('whatsapp-link-float');
        zcta.textContent = (es ? 'Lo quiero' : 'Quero este') + ' · Nº ' + n;
        if (wa) zcta.href = wa.href.split('?')[0] + '?text=' + encodeURIComponent(es
          ? `¡Hola, Francis! Vi la promo de lanzamiento (tatuaje de hasta 5 cm por R$64) y quiero el diseño nº ${n}.`
          : `Oi, Francis! Vi a promo de lançamento (tatuagem até 5 cm por R$64) e quero o desenho nº ${n}.`);
        zcta.onclick = () => { if (typeof gtag === 'function') gtag('event', 'whatsapp_click', { link_location: 'promo_desenho', design: n, language: es ? 'es' : 'pt' }); };
      }
      group = [...img.closest('.portfolio-grid, .designs-grid, .promo-grid')?.querySelectorAll('img') || [img]];
      dialog.classList.toggle('single', group.length < 2);
      show(group.indexOf(img));
      dialog.showModal();
    });
  });
})();

// Promo: botones de WhatsApp con el mensaje de la promo ya escrito
(() => {
  const es = document.documentElement.lang.toLowerCase().startsWith('es');
  const base = document.getElementById('whatsapp-link-float');
  const msg = {
    pt: ['Oi, Francis! Vi a promo de lançamento (tatuagem até 5 cm por R$64) e quero o desenho nº ___.',
         'Oi, Francis! Vi a promo de lançamento (até 5 cm por R$64) e tenho outro desenho. Posso mandar a referência?'],
    es: ['¡Hola, Francis! Vi la promo de lanzamiento (tatuaje de hasta 5 cm por R$64) y quiero el diseño nº ___.',
         '¡Hola, Francis! Vi la promo de lanzamiento (hasta 5 cm por R$64) y tengo otro diseño. ¿Puedo enviarte la referencia?'],
  }[es ? 'es' : 'pt'];
  document.querySelectorAll('[data-wa-promo]').forEach((a) => {
    const own = a.dataset.waPromo === 'own';
    if (base) a.href = base.href.split('?')[0] + '?text=' + encodeURIComponent(msg[own ? 1 : 0]);
    a.addEventListener('click', () => {
      if (typeof gtag === 'function') gtag('event', 'whatsapp_click', { link_location: own ? 'promo_propio' : a.closest('.mobile-cta') ? 'promo_barra' : 'promo', language: es ? 'es' : 'pt' });
    });
  });
})();

// Estilos: cada botón abre WhatsApp con el estilo ya escrito
(() => {
  const es = document.documentElement.lang.toLowerCase().startsWith('es');
  const base = document.getElementById('whatsapp-link-float');
  if (!base) return;
  document.querySelectorAll('.style-link').forEach((a) => {
    const style = a.dataset.style;
    a.href = base.href.split('?')[0] + '?text=' + encodeURIComponent(a.dataset.msg || (es
      ? `¡Hola, Francis! Vi la web y quiero un tatuaje en estilo ${style}.`
      : `Oi, Francis! Vi o site e quero uma tatuagem no estilo ${style}.`));
    a.addEventListener('click', () => {
      if (typeof gtag === 'function') gtag('event', 'whatsapp_click', { link_location: 'estilo_' + style, language: es ? 'es' : 'pt' });
    });
  });
})();

// Mapa de zonas de atención (mapa.svg, límites de OpenStreetMap)
(() => {
  const box = document.getElementById('area-map');
  const select = document.getElementById('fr-bairro');
  const status = document.getElementById('area-status');
  if (!box || !select) return;
  const es = document.documentElement.lang.toLowerCase().startsWith('es');
  const mark = () => {
    const n = select.value;
    box.querySelectorAll('.zona').forEach((z) => z.classList.toggle('sel', z.classList.contains('on') && z.dataset.nome === n));
    const other = n === (es ? 'Otro barrio' : 'Outro bairro');
    status.textContent = !n ? '' : other
      ? (es ? 'Escríbeme y vemos si llego hasta allí.' : 'Me chama e vemos se chego até aí.')
      : (es ? `Sí, atiendo en ${n}.` : `Sim, atendo em ${n}.`);
  };
  select.addEventListener('change', mark);
  fetch('/mapa.svg').then((r) => r.ok ? r.text() : Promise.reject()).then((svg) => {
    box.append(new DOMParser().parseFromString(svg, 'image/svg+xml').documentElement);
    box.querySelectorAll('.zona.on').forEach((z) => z.addEventListener('click', () => {
      select.value = z.dataset.nome;
      mark();
    }));
    mark();
    new IntersectionObserver(([e], o) => { if (e.isIntersecting) { box.classList.add('seen'); o.disconnect(); } }, { threshold: 0.3 }).observe(box);
  }).catch(() => box.remove());
})();

// Barra de WhatsApp en celular: abre el chat con mensaje listo y aparece después del botón del título
(() => {
  const es = document.documentElement.lang.toLowerCase().startsWith('es');
  const a = document.getElementById('whatsapp-link-bar');
  const base = document.getElementById('whatsapp-link-float');
  if (!a) return;
  if (base) {
    a.href = base.href.split('?')[0] + '?text=' + encodeURIComponent(es
      ? '¡Hola, Francis! Vengo desde la web y quería reservar un tatuaje.'
      : 'Oi, Francis! Vim pelo site e queria agendar uma tatuagem.');
    a.addEventListener('click', () => {
      if (typeof gtag === 'function') gtag('event', 'whatsapp_click', { link_location: 'barra', language: es ? 'es' : 'pt' });
    });
  }
  // se oculta mientras se ve otro botón de envío: el del título o el formulario
  const hero = document.querySelector('.hero-actions');
  const form = document.getElementById('agenda-form');
  if (!hero) return;
  let atTop = true;
  let inForm = false;
  const watch = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.target === hero) atTop = e.isIntersecting || e.boundingClientRect.top > 0;
      else inForm = e.isIntersecting;
    });
    a.parentElement.classList.toggle('hide', atTop || inForm);
  });
  watch.observe(hero);
  if (form) watch.observe(form);
})();

function quedanDias(dias, lang) {
  if (dias <= 0) return lang === 'es' ? 'último día' : 'último dia';
  if (dias === 1) return lang === 'es' ? 'queda 1 día' : 'falta 1 dia';
  return lang === 'es' ? `quedan ${dias} días` : `faltam ${dias} dias`;
}

// Banner plegable (promo y aviso de flash): la X lo pliega a una barra mínima que lo vuelve a abrir; se recuerda en el navegador
function plegable(bar, mini, key, ev) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const MS = reduced ? 0 : 700;
  // Plegar y abrir son un solo movimiento: el banner cambia de altura a la vez que crece/se encoge la barra mínima
  const remember = (v) => { try { v ? localStorage.setItem(key, '1') : localStorage.removeItem(key); } catch (e) {} };
  let folded = false;
  try { folded = localStorage.getItem(key) === '1'; } catch (e) {}
  if (folded) { // cerrada antes: se carga ya plegada, sin animación
    bar.style.animation = 'none';
    bar.style.maxHeight = '0px';
    bar.classList.add('is-folded');
    bar.inert = true;
    mini.style.transition = 'none';
    mini.inert = false;
    mini.classList.add('is-shown');
    requestAnimationFrame(() => { mini.style.transition = ''; });
  }
  let timer;
  bar.querySelector('.promo-bar-close, .flash-aviso-close').addEventListener('click', () => {
    clearTimeout(timer);
    bar.classList.remove('is-moving');
    ev('close');
    remember(true);
    bar.style.maxHeight = bar.offsetHeight + 'px';
    void bar.offsetHeight; // fija el punto de partida de la transición
    bar.style.maxHeight = '0px';
    bar.classList.add('is-folded');
    bar.inert = true;
    mini.inert = false;
    mini.classList.add('is-shown');
    mini.setAttribute('aria-expanded', 'false');
  });
  mini.addEventListener('click', () => {
    ev('reopen');
    remember(false);
    // altura natural del banner, medida sin transición
    bar.style.transition = 'none';
    bar.classList.remove('is-folded');
    bar.style.maxHeight = '';
    const h = bar.offsetHeight;
    bar.classList.add('is-folded');
    bar.style.maxHeight = '0px';
    void bar.offsetHeight;
    bar.style.transition = '';
    bar.classList.add('is-moving');
    bar.classList.remove('is-folded');
    bar.style.maxHeight = h + 'px';
    bar.inert = false;
    mini.classList.remove('is-shown');
    mini.inert = true;
    timer = setTimeout(() => { bar.style.maxHeight = ''; bar.classList.remove('is-moving'); }, MS + 50);
  });
}

// Banner de la promo: la X lo pliega a una barra mínima que lo vuelve a bajar; se quita pasado el 31/12/2026 (hora de Brasil)
(() => {
  const bar = document.getElementById('promo-bar');
  const mini = document.getElementById('promo-mini');
  if (!bar || !mini) return;
  if (Date.now() >= Date.parse('2027-01-01T00:00:00-03:00')) { bar.remove(); mini.remove(); return; }
  const lang = document.documentElement.lang.toLowerCase().startsWith('es') ? 'es' : 'pt';
  const ev = (action) => { if (typeof gtag === 'function') gtag('event', 'promo_banner', { action, language: lang }); };
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Días que quedan de promo (hora de Brasil); 0 = último día
  const dias = Math.ceil((Date.parse('2027-01-01T00:00:00-03:00') - Date.now()) / 864e5) - 1;
  const quedan = quedanDias(dias, lang);
  const info = bar.querySelector('.promo-bar-info');
  const short = bar.querySelector('.promo-bar-short');
  if (info) info.append(' · ', quedan);
  if (short) short.append(document.createElement('br'), quedan);
  ev('view');
  bar.querySelector('.promo-bar-btn').addEventListener('click', () => ev('click'));
  plegable(bar, mini, 'promo-plegada', ev);
  // Al recargar el navegador restaura el scroll y el banner queda fuera de vista: se sube suave para mostrarlo
  if (!location.hash) addEventListener('load', () => setTimeout(() => {
    if (scrollY > 0) scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  }, 150));
})();

// Promo página: pasado el 31/12/2026 (hora de Brasil) se reemplaza la oferta por el aviso de cierre
(() => {
  const ended = document.querySelector('.promo-ended');
  if (!ended || Date.now() < Date.parse('2027-01-01T00:00:00-03:00')) return;
  ended.hidden = false;
  document.body.classList.add('promo-expired');
})();

// Página de la promo: cuenta regresiva junto a la validez
(() => {
  const info = document.querySelector('.promo-hero.promo-live .promo-hero-info');
  const dias = Math.ceil((Date.parse('2027-01-01T00:00:00-03:00') - Date.now()) / 864e5) - 1;
  if (info && dias >= 0) info.append(' · ', quedanDias(dias, document.documentElement.lang.toLowerCase().startsWith('es') ? 'es' : 'pt'));
})();

// Promo: el precio baja de 80 a 64 y los bloques aparecen al hacer scroll (no con movimiento reducido)
(() => {
  const hero = document.querySelector('.promo-hero');
  if (!hero || matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  const num = hero.querySelector('.promo-count');
  if (!num) return; // la página de flash reutiliza .promo-hero sin precio
  const from = 80, to = 64, dur = 1100, start = performance.now() + 650;
  const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  num.textContent = from;
  const tick = (now) => {
    const x = Math.min(Math.max((now - start) / dur, 0), 1);
    num.textContent = Math.round(from - (from - to) * ease(x));
    if (x < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
  const items = [...document.querySelectorAll('[data-reveal], .promo-item')];
  items.forEach((el, i) => {
    el.setAttribute('data-reveal', '');
    if (el.classList.contains('promo-item')) el.style.setProperty('--d', (i % 6) * 0.06 + 's');
  });
  document.querySelectorAll('.steps li').forEach((li, i) => li.style.setProperty('--d', i * 0.15 + 's'));
  document.documentElement.classList.add('reveal-on');
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }), { threshold: 0.15, rootMargin: '0px 0px -6% 0px' });
  items.forEach((el) => io.observe(el));
})();

// Página Links: los botones salen de /perfil.json (mismo archivo que editará el dashboard)
(() => {
  const list = document.getElementById('links-list');
  if (!list) return;
  // una sola página: idioma del navegador (es si empieza con "es"), pt por defecto
  const es = (navigator.languages?.[0] || navigator.language || 'pt').toLowerCase().startsWith('es');
  const L = es ? 'es' : 'pt';
  const pick = (v) => (v && typeof v === 'object' ? v[L] : v);
  if (es) {
    document.documentElement.lang = 'es';
    document.getElementById('links-foot').textContent = 'Francis · Tatuaje a domicilio · Curitiba';
    document.getElementById('links-back').textContent = 'Volver al sitio';
    document.getElementById('links-back').href = '/es/';
    document.getElementById('links-privacy').textContent = 'Privacidad';
    document.getElementById('links-privacy').href = '/es/privacidad/';
    list.firstElementChild.textContent = 'Reservar por WhatsApp'; // el resto lo rehace el JSON
  }
  fetch('/perfil.json').then((r) => r.json()).then((p) => {
    const href = {
      whatsapp: p.whatsapp && 'https://wa.me/' + p.whatsapp.replace(/\D/g, ''),
      tiktok: p.tiktok && 'https://www.tiktok.com/@' + p.tiktok.replace(/^@/, ''),
      instagram: p.instagram && 'https://www.instagram.com/' + p.instagram.replace(/^@/, ''),
      maps: p.maps,
    };
    const sub = document.getElementById('links-sub');
    if (sub && pick(p.descripcion)) sub.textContent = pick(p.descripcion);
    const nuevos = p.links.flatMap((l) => {
      const url = l.tipo === 'url' ? pick(l.url) : href[l.tipo];
      if (!url || (l.hasta && Date.now() >= Date.parse(l.hasta))) return [];
      const a = document.createElement('a');
      a.className = 'btn' + (l.destacado ? ' btn-primary' : '');
      a.href = url;
      a.textContent = pick(l.texto);
      if (/^https?:/.test(url)) { a.target = '_blank'; a.rel = 'noopener'; }
      a.addEventListener('click', () => {
        if (typeof gtag === 'function') gtag('event', 'link_click', { link_id: l.id, language: es ? 'es' : 'pt' });
      });
      return [a];
    });
    // si ya coincide con el HTML inicial, no se reemplaza (evita repetir la animación de entrada)
    const firma = (nodos) => nodos.map((n) => n.getAttribute('href') + '|' + n.textContent).join('\n');
    if (firma(nuevos) !== firma([...list.children])) {
      list.classList.add('links-ready');
      list.replaceChildren(...nuevos);
    }
  }).catch(() => {}); // si falla, queda el botón de WhatsApp del HTML
})();

// Flash day: aviso en todo el sitio los días previos al flash (flash.json: fecha y aviso_dias); la página /flash/ se llena desde el mismo JSON
(() => {
  const es = document.documentElement.lang.toLowerCase().startsWith('es');
  const L = es ? 'es' : 'pt';
  const base = document.getElementById('whatsapp-link-float');
  const wa = (text) => (base ? base.href.split('?')[0] : 'https://wa.me/') + '?text=' + encodeURIComponent(text);
  const ev = (name, params) => { if (typeof gtag === 'function') gtag('event', name, { language: L, ...params }); };
  const onFlash = !!document.getElementById('flash-grid');
  const generic = es ? '¡Hola, Francis! Vi el flash day y quiero saber más.' : 'Oi, Francis! Vi o flash day e quero saber mais.';
  document.querySelectorAll('[data-wa-flash]').forEach((a) => {
    a.href = wa(a.dataset.waText || generic);
    a.addEventListener('click', () => ev('whatsapp_click', { link_location: 'flash' }));
  });

  fetch('/flash.json').then((r) => (r.ok ? r.json() : null)).then((f) => {
    if (!f) return;
    const t0 = Date.parse(f.fecha + 'T00:00:00-03:00');
    if (isNaN(t0)) return;
    // días de calendario (hora de Brasil) hasta el flash: >0 antes, 0 el día, <0 después
    const DAY = 864e5, BR = 3 * 36e5;
    const dias = Math.floor((t0 - BR) / DAY) - Math.floor((Date.now() - BR) / DAY);
    const [, mm, dd] = f.fecha.split('-');
    const fecha = dd + '/' + mm;
    const tema = f.tema[L];
    const hoy = new Date(Date.now() - BR).toISOString().slice(0, 7);
    const estadoFlash = dias > 0 ? 'antes' : (hoy === f.fecha.slice(0, 7) ? 'activo' : 'pasado');
    const poner = (nombre, texto) => document.querySelectorAll(`[data-flash="${nombre}"]`).forEach((n) => { n.textContent = texto; });
    const pronto = es ? 'La fecha del próximo flash day sale pronto.' : 'A data do próximo flash day sai em breve.';
    // recuadro de las home: el HTML trae el texto previo a la fecha
    if (estadoFlash === 'antes') {
      poner('home-kicker', `${es ? 'Próxima promoción' : 'Próxima promoção'} · ${fecha}`);
    } else if (estadoFlash === 'activo') {
      poner('home-kicker', es ? 'Este mes' : 'Este mês');
      poner('home-lead', es ? 'La agenda del mes está abierta. Cada diseño se tatúa una sola vez.' : 'A agenda do mês está aberta. Cada desenho é tatuado uma só vez.');
    } else {
      poner('home-kicker', es ? 'Muy pronto' : 'Em breve');
      poner('home-title', 'Flash Day');
      poner('home-lead', pronto);
    }
    const cuando = dias > 1 ? (es ? `faltan ${dias} días` : `faltam ${dias} dias`)
      : dias === 1 ? (es ? 'es mañana' : 'é amanhã') : (es ? 'es hoy' : 'é hoje');

    // Aviso previo en todo el sitio. Estilo según flash.json ("aviso_estilo" y, hasta 680px, "aviso_estilo_movil": barra | tarjeta | pastilla).
    const estilos = ['barra', 'tarjeta', 'pastilla'];
    const enVentana = dias >= 0 && dias <= (f.aviso_dias ?? 5);
    const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };
    const elegido = matchMedia('(max-width: 680px)').matches ? (f.aviso_estilo_movil ?? f.aviso_estilo) : f.aviso_estilo;
    const estilo = estilos.includes(elegido) ? elegido : 'barra';

    const mostrarAviso = () => {
      const nav = document.querySelector('.page > .nav');
      const href = es ? '/es/flash/' : '/flash/';
      const verTxt = es ? 'Ver el flash →' : 'Ver o flash →';
      const diaTxt = `${es ? 'día' : 'dia'} ${fecha}` + (enVentana ? ` · ${cuando}` : '');
      const bar = el('div', 'flash-aviso flash-aviso--' + estilo);
      bar.setAttribute('role', 'region');
      bar.setAttribute('aria-label', 'Flash day');
      const link = el('a', estilo === 'tarjeta' ? 'btn btn-primary' : 'flash-aviso-link', verTxt);
      link.href = href;
      link.addEventListener('click', () => ev('flash_aviso', { action: 'click', style: estilo }));
      if (estilo === 'tarjeta') {
        const texto = el('div', 'flash-aviso-text');
        texto.append(el('p', 'flash-aviso-kicker', 'Flash day'), el('p', 'flash-aviso-title', tema), el('p', 'flash-aviso-when', diaTxt));
        bar.append(el('div', 'flash-aviso-stamp', '1/1'), texto, link);
      } else if (estilo === 'pastilla') {
        link.textContent = `Flash day · ${fecha} · ver →`;
        bar.append(link);
      } else {
        const p = el('p', '', `Flash day · ${tema} · ${diaTxt} `);
        p.append(link);
        bar.append(p);
      }
      const x = el('button', 'flash-aviso-close', '×');
      x.type = 'button';
      x.setAttribute('aria-label', es ? 'Cerrar aviso' : 'Fechar aviso');
      if (estilo !== 'barra') x.addEventListener('click', () => { ev('flash_aviso', { action: 'close', style: estilo }); bar.remove(); });
      bar.append(x);
      if (estilo === 'pastilla') document.body.append(bar);
      else if (nav) nav.before(bar);
      else return;
      if (estilo === 'barra') {
        bar.classList.add('promo-bar');
        const mini = el('button', 'promo-mini flash-mini', `Flash day · ${fecha} · ver ▾`);
        mini.type = 'button';
        mini.inert = true;
        mini.setAttribute('aria-expanded', 'false');
        bar.after(mini);
        plegable(bar, mini, 'flash-plegada-' + f.fecha, (action) => ev('flash_aviso', { action, style: estilo }));
      }
      ev('flash_aviso', { action: 'view', style: estilo });
    };

    // en las home, mientras siga la barra de la promo no se apila el aviso
    if (!onFlash && enVentana && !document.getElementById('promo-bar') && !document.body.classList.contains('promo-expired')) mostrarAviso();
    // página de la promo cerrada: fecha del próximo flash, si aún no pasó
    if (dias >= 0) document.querySelectorAll('[data-flash="proxima"]').forEach((n) => { n.textContent = fecha; });

    if (!onFlash) return;
    document.querySelectorAll('[data-flash="tema"]').forEach((el) => { el.textContent = tema; });
    document.querySelectorAll('[data-flash="fecha"]').forEach((el) => { el.textContent = fecha; });
    document.querySelectorAll('[data-flash="cuenta"]').forEach((el) => {
      el.textContent = dias > 0 ? cuando[0].toUpperCase() + cuando.slice(1) : (dias === 0 ? (es ? 'Hoy se liberan' : 'Hoje são liberados') : '');
    });
    document.querySelectorAll('[data-flash="estado"]').forEach((el) => {
      el.textContent = dias > 0
        ? (es ? `La agenda abre el ${fecha} (${cuando}).` : `A agenda abre dia ${fecha} (${cuando}).`)
        : (estadoFlash === 'activo' ? (es ? 'La agenda del mes está abierta.' : 'A agenda do mês está aberta.') : pronto);
    });
    // precio único y tamaño: solo se muestran cuando están en flash.json
    const detalle = [f.preco && `${es ? 'Precio único' : 'Preço único'}: ${f.preco}`, f.tamanho && `${es ? 'Tamaño' : 'Tamanho'}: ${f.tamanho}`].filter(Boolean).join(' · ');
    document.querySelectorAll('[data-flash="detalle"]').forEach((n) => { n.textContent = detalle; n.hidden = !detalle || estadoFlash === 'pasado'; });
    const grid = document.getElementById('flash-grid');
    const lista = f.desenhos || [];
    if (estadoFlash === 'pasado') { // flash terminado: se ocultan los diseños viejos y no se muestra una fecha pasada
      poner('tema', 'Flash day');
      poner('soon-kicker', es ? 'Muy pronto' : 'Em breve');
      document.querySelectorAll('.flash-soon-when').forEach((n) => n.remove());
      return;
    }
    if (dias < 0) poner('soon-kicker', es ? 'Están por salir' : 'Saindo agora');
    if (dias < 0) document.querySelectorAll('.flash-soon-when').forEach((n) => n.remove());
    if (!lista.length) return;
    document.querySelectorAll('[data-flash="vacio"]').forEach((el) => el.remove());
    lista.forEach((d) => {
      const n = String(d.n).padStart(2, '0');
      const item = document.createElement('div');
      item.className = 'flash-item' + (d.reservado ? ' is-sold' : '');
      const fig = document.createElement('figure');
      fig.className = 'plate plate-portfolio';
      const img = document.createElement('img');
      img.className = 'plate-img';
      img.src = d.src;
      img.width = d.w;
      img.height = d.h;
      img.loading = 'lazy';
      img.decoding = 'async';
      img.alt = (es ? 'Diseño flash nº ' : 'Desenho flash nº ') + n;
      fig.append(img);
      const num = document.createElement('p');
      num.className = 'promo-num';
      num.textContent = 'Nº ' + n;
      item.append(fig, num);
      const abierto = dias <= 0 && !d.reservado;
      const btn = document.createElement(abierto ? 'a' : 'span');
      btn.className = abierto ? 'btn btn-primary flash-btn' : 'flash-btn flash-btn-off';
      if (abierto) {
        btn.href = wa(es ? `¡Hola, Francis! Vi el flash day (${tema}) y quiero el diseño nº ${n}.` : `Oi, Francis! Vi o flash day (${tema}) e quero o desenho nº ${n}.`);
        btn.target = '_blank';
        btn.rel = 'noopener';
        btn.textContent = (es ? 'Lo quiero' : 'Quero este') + ' · Nº ' + n;
        btn.addEventListener('click', () => ev('whatsapp_click', { link_location: 'flash_desenho', design: n }));
      } else {
        btn.textContent = d.reservado ? (es ? 'Reservado' : 'Reservado') : (es ? `Abre el ${fecha}` : `Abre dia ${fecha}`);
      }
      item.append(btn);
      grid.append(item);
    });
  }).catch(() => {});
})();
