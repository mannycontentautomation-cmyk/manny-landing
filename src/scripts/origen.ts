// De dónde llegó la visita. La primera página que ve y el sitio que la trajo se
// guardan en la pestaña (sessionStorage) y viajan en el `source` del formulario:
//   acceso:hero|ideas-de-posteos|google      rec:calendario-2027|calendario-2027|google
// El endpoint corta en 64 caracteres. No se guarda nada que identifique a la persona.
const CLAVE = 'manny-origen';
const limpio = (s: string, n: number) => s.toLowerCase().replace(/[^a-z0-9._-]/g, '').slice(0, n);

export function anotarOrigen() {
  try {
    if (sessionStorage.getItem(CLAVE)) return;
    const pagina = location.pathname.split('/').filter(Boolean).pop() ?? 'home';
    const utm = new URLSearchParams(location.search).get('utm_source');
    let sitio = 'directo';
    if (utm) sitio = utm;
    else if (document.referrer) {
      const host = new URL(document.referrer).hostname.replace(/^(www|m|l|lm)\./, '');
      if (host !== location.hostname) sitio = host.split('.')[0];
    }
    sessionStorage.setItem(CLAVE, `${limpio(pagina, 24)}|${limpio(sitio, 12)}`);
  } catch { /* sin sessionStorage: el source viaja sin origen */ }
}

export function fuente(base: string) {
  try {
    const o = sessionStorage.getItem(CLAVE);
    return o ? `${base}|${o}` : base;
  } catch { return base; }
}
