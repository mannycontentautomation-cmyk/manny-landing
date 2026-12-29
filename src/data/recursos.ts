// Fuente única de los recursos: índice, "seguí por acá", sitemap y JSON-LD.
import { rubros } from './rubros';
export interface Recurso { url: string; slug: string; titulo: string; desc: string; corto: string }
export const PUBLICADO = '2026-12-29';
export const recursos: Recurso[] = [
  { url: '/calendario-2027/', slug: 'calendario-2027', corto: 'Calendario 2027', titulo: 'Calendario 2027 de Argentina para redes', desc: 'Feriados, fechas comerciales y una idea de posteo para cada una. Se descarga gratis.' },
  { url: '/ideas-de-posteos/', slug: 'ideas-de-posteos', corto: 'Ideas de posteos', titulo: 'Ideas de posteos para tu negocio', desc: 'Elegí tu rubro y qué querés contar, y llevate tres ideas para esta semana.' },
  { url: '/guias/calendario-de-contenido/', slug: 'calendario-de-contenido', corto: 'Cómo armar tu calendario', titulo: 'Cómo armar un calendario de contenido', desc: 'Un mes de posteos en seis pasos, con un ejemplo completo y una planilla para copiar.' },
  { url: '/guias/aprobar-contenido-con-clientes/', slug: 'aprobar-contenido', corto: 'Aprobar contenido con clientes', titulo: 'Cómo aprobar contenido con tus clientes', desc: 'Para community managers: qué mandar, cuándo, y los mensajes ya escritos.' },
];
export const deRubros: Recurso[] = rubros.map((r) => ({ url: `/ideas-de-posteos/${r.slug}/`, slug: r.slug, corto: r.nombre, titulo: r.titulo, desc: r.desc }));
