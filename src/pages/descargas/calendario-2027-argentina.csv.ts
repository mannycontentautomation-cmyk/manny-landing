// Punto y coma + BOM: así abre bien en Excel en español y en Google Sheets.
import { fechas, diaSemana } from '../../data/fechas2027';
const c = (s: string) => `"${s.replace(/"/g, '""')}"`;
const tipo = { feriado: 'Feriado', comercial: 'Comercial', tema: 'Para contar algo' };
export const GET = () => {
  const filas = fechas.map((f) => [f.d, f.hasta ?? '', diaSemana(f.d), f.n, f.nota?.startsWith('Día no laborable') ? 'No laborable' : f.fer ? 'Comercial y feriado' : tipo[f.t], f.conf ? 'A confirmar' : '', f.idea, f.nota ?? ''].map(c).join(';'));
  return new Response('\ufeff' + ['Fecha;Hasta;Día;Nombre;Tipo;Estado;Idea de posteo;Nota', ...filas, '', c('Fuente: https://manny.tools/calendario-2027/')].join('\r\n') + '\r\n');
};
