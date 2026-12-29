import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://manny.tools',
  integrations: [
    tailwind({
      applyBaseStyles: false,
    }),
    // lastmod: fecha de la última revisión de contenido. Actualizar al cambiar textos.
    sitemap({ lastmod: new Date('2026-12-29') }),
  ],
});
