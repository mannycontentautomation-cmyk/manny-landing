import { fechas } from '../../data/fechas2027';
const esc = (s: string) => s.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
const mas1 = (d: string) => { const x = new Date(d + 'T12:00:00Z'); x.setUTCDate(x.getUTCDate() + 1); return x.toISOString().slice(0, 10).replace(/-/g, ''); };
// RFC 5545: líneas de hasta 75 octetos, la continuación empieza con un espacio.
const plegar = (l: string) => {
  const out: string[] = []; let a = '', n = 0;
  for (const ch of l) { const b = new TextEncoder().encode(ch).length; if (n + b > 74) { out.push(a); a = ' '; n = 1; } a += ch; n += b; }
  return [...out, a].join('\r\n');
};
export const GET = () => {
  const l = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Manny//Calendario 2027//ES', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'X-WR-CALNAME:Calendario 2027 para redes', 'X-WR-TIMEZONE:America/Argentina/Buenos_Aires'];
  fechas.forEach((f, i) => l.push('BEGIN:VEVENT', `UID:2027-${i}-${f.d}@manny.tools`, 'DTSTAMP:20261229T120000Z', `DTSTART;VALUE=DATE:${f.d.replace(/-/g, '')}`, `DTEND;VALUE=DATE:${mas1(f.hasta ?? f.d)}`, `SUMMARY:${esc(f.n + (f.conf ? ' (a confirmar)' : ''))}`, `DESCRIPTION:${esc(`Idea: ${f.idea}${f.nota ? `\n${f.nota}` : ''}\nhttps://manny.tools/calendario-2027/`)}`, 'TRANSP:TRANSPARENT', 'END:VEVENT'));
  l.push('END:VCALENDAR');
  return new Response(l.map(plegar).join('\r\n') + '\r\n');
};
