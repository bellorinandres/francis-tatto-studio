// Google Analytics só carrega depois do consentimento (LGPD).
(() => {
  const ID = 'G-B3Q290DFT1';
  const KEY = 'consent-analytics';
  // /links/ es una sola página para los dos idiomas: ahí manda el navegador, igual que en script.js
  const idioma = location.pathname.startsWith('/links') ? navigator.languages?.[0] || navigator.language || 'pt' : document.documentElement.lang;
  const es = idioma.toLowerCase().startsWith('es');
  const T = es
    ? { text: 'Usamos cookies de Google Analytics para saber cómo se usa la web. Solo se activan si aceptas.', more: 'Política de privacidad', url: '/es/privacidad/', yes: 'Aceptar', no: 'Rechazar', label: 'Aviso de cookies' }
    : { text: 'Usamos cookies do Google Analytics para entender como o site é usado. Elas só são ativadas se você aceitar.', more: 'Política de privacidade', url: '/privacidade/', yes: 'Aceitar', no: 'Recusar', label: 'Aviso de cookies' };

  // localStorage pode falhar (modo privado): nesse caso o aviso volta a aparecer
  const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
  const save = (v) => { try { localStorage.setItem(KEY, v); } catch {} };

  const load = () => {
    if (window.gtag) return;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', ID);
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.appendChild(s);
  };

  const revoke = () => {
    window['ga-disable-' + ID] = true;
    const domain = location.hostname.replace(/^www\./, '');
    document.cookie.split(';').map((c) => c.split('=')[0].trim()).filter((n) => n.startsWith('_ga')).forEach((n) => {
      document.cookie = n + '=; Max-Age=0; path=/';
      document.cookie = n + '=; Max-Age=0; path=/; domain=.' + domain;
    });
  };

  const banner = () => {
    if (document.querySelector('.cookie-banner')) return;
    const box = document.createElement('section');
    box.className = 'cookie-banner';
    box.setAttribute('aria-label', T.label);
    const p = document.createElement('p');
    const a = document.createElement('a');
    a.href = T.url;
    a.textContent = T.more;
    p.append(T.text + ' ', a);
    const actions = document.createElement('div');
    [['denied', T.no], ['granted', T.yes]].forEach(([value, label]) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn btn-primary';
      b.textContent = label;
      b.addEventListener('click', () => {
        const had = !!window.gtag;
        save(value);
        box.remove();
        if (value === 'granted') load();
        else if (had) { revoke(); location.reload(); }
      });
      actions.appendChild(b);
    });
    box.append(p, actions);
    document.body.appendChild(box);
  };

  if (read() === 'granted') load();
  document.addEventListener('DOMContentLoaded', () => {
    if (!read()) banner();
    document.querySelectorAll('[data-cookie-settings]').forEach((el) => el.addEventListener('click', banner));
  });
})();
