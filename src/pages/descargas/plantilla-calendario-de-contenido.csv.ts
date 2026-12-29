import { planMes } from '../../data/planMes';
const c = (s: string) => `"${s.replace(/"/g, '""')}"`;
export const GET = () => new Response('\ufeff' + ['Fecha;Para qué;Tema;Formato;Qué falta;Texto;Estado', ...planMes.map((f) => [...f, '', 'Idea'].map(c).join(';')), ...Array(12).fill(';;;;;;')].join('\r\n') + '\r\n');
