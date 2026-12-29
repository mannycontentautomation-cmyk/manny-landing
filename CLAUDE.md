# CLAUDE.md

Marketing landing for **Manny** (manny.tools) — single page, scroll-down, **editorial typographic direction**.

> **Landing v6 en la rama `landing-v6`** (sin mergear). Implementa el diseño de Juan **"Manny, landing elevada"** (artifact claude.ai `3vydJHKzSK1GReM3uT6umC`): tema claro papel, Fraunces + Instrument Sans, una marca de ejemplo (**Lola Panadería**) cruza toda la página. **Versión 2 del artifact** (ajustes de Juan, 2026-12): hero con arcos que se pintan, caos que se archiva, cuatro casos que se tachan, la pieza que viaja por la app, principio que se escribe letra a letra (fondo `--tint`), precio, acceso. Más la sección **Cliente** (nuestra, no está en el artifact). Vercel auto-deploya `main`. Vercel auto-deploya `main`.
>
> **Histórico:** v5 (oscura con grid, comp Figma `Landing_design` `i3ZYmyBqNw7W7rrMc0sd8b`) es lo que está en `main`/producción hasta mergear v6. `landing-v4` y `landing-v3` quedan en sus ramas. Un reskin intermedio de v5 con la guía de estilo quedó en `git stash` ("style-guide-test WIP").

> **Versión actual en producción: emprendedores y pymes** (rama `landing-emprendedores`, publicada en `main` el 2026-12-28). Estas reglas mandan sobre las de abajo:
> - **Voz**: rioplatense, de vos. Nunca tuteo. "Posteo" (no pieza ni post), "tu negocio" (no tu marca), "perfil de tu negocio" (no brief). No usar: asistente, plataforma, coordinación, equipo, agencia, cuentas, torre de control. La única mención a la IA es la cuarta tarjeta de Cambia.
> - **No decir**: que Manny genera imágenes, publica solo o se conecta con Instagram, muestra métricas, aprende de las aprobaciones, hace vender más, que se entra ya mismo, ni que otros negocios lo usan.
> - **Orden**: Nav → Hero → Cambia → ComoFunciona → Principio → Cliente (community managers, fondo noche, 4 opciones) → Acceso → Footer. `Caos.astro` y `Precio.astro` quedan en el repo sin usar.
> - **Mockups de Cambia**: cada tarjeta tiene su forma (notas de ideas, calendario que se llena, posteo que se escribe, ficha del negocio), clases `.ca-*` en tokens.css.
> - **Imagen para compartir**: `public/assets/og-emprendedores.jpg` (1200×630, la portada: H1, ilustración y tarjetas). `og-image.png` es la vieja de agencias, sin uso. Si cambia, usar un nombre de archivo nuevo: WhatsApp guarda la anterior.
> - **Form**: "Nombre de tu negocio" viaja como `agencia` y "¿Para quién es?" como `marcas` (nombres internos sin cambiar).

## Recursos y SEO (desde 2026-12-29)

Páginas para que nos encuentren desde un buscador. Todas usan `src/layouts/Recurso.astro` (migas, encabezado, FAQ, formulario corto, JSON-LD, imagen propia en `public/assets/og/<slug>.jpg`) y `src/styles/recursos.css` (prefijo `.rc-`).

- `/calendario-2027/`: `src/data/fechas2027.ts`. Descargas .ics y .csv en `src/pages/descargas/`. **Pendiente de actualizar cuando se anuncien**: días no laborables turísticos (decreto), feriado del 20/11, Hot Sale y CyberMonday (CACE). Sacar `conf: true` al confirmar.
- `/ideas-de-posteos/` (generador, sin IA: elige de una lista escrita a mano) y `/ideas-de-posteos/<rubro>/`: `src/data/rubros.ts`. Rubro nuevo = una entrada con contenido propio, no una copia con otro nombre, más su imagen og y su línea en `llms.txt`.
- `/guias/calendario-de-contenido/` (con planilla, `src/data/planMes.ts`) y `/guias/aprobar-contenido-con-clientes/` (community managers).
- `/recursos/` (índice) y `404.astro`. Índice y enlaces cruzados salen de `src/data/recursos.ts`.
- **De dónde viene cada pedido**: `src/scripts/origen.ts` arma el `source`: `rec:<página del form>|<primera página>|<google, instagram, directo...>` o `acceso:<cta>|<primera página>|<origen>`. Máximo 64 caracteres. Llega en el aviso interno y en la tabla.
- **Fechas**: al cambiar contenido, actualizar `PUBLICADO` en `recursos.ts` y `lastmod` en `astro.config.mjs`.
- **IndexNow** (Bing y otros): la clave es el archivo `public/<32 hex>.txt`. Después de publicar páginas nuevas, POST a `https://api.indexnow.org/indexnow` con `host`, `key`, `keyLocation` y `urlList`.
- **Fuentes propias** en `public/fonts` (`src/styles/fonts.css`), cacheadas un año por `vercel.json`: si cambia un archivo, cambiarle el nombre. Fraunces solo trae peso 260 a 400.
- No poner `trailingSlash` en `vercel.json`: redirige también `/api/waitlist`. El canonical ya resuelve la barra final.
- El repo `manny-docs` cambió de estructura: voz y copy en `MANNY-OS/03-marketing/marca-y-voz/`, producto en `MANNY-OS/02-producto/definicion/producto.md`.

## Stack

- **Astro 5** (static SSG, no SSR) + **TypeScript strict**
- **Tailwind CSS v3** via `@astrojs/tailwind` (mapeo de tokens en `tailwind.config.ts`; los estilos reales viven en los `<style>` de cada componente)
- Fonts: **Fraunces** (display variable; `.serif` = peso 260, `SOFT 100`, `WONK 0`) + **Geist** solo en mockups de la app + **Instrument Sans** (body 400..700). Servidas desde `public/fonts` (ver Recursos y SEO).
- **Tema claro**: `--paper` (#F6F4EF) de base, `--raised` blanco, `--sunken` para acceso/footer. Excepciones: Caos va en `--night`, Principio en `--tint`, Cómo funciona en `--raised` (en `landing-emprendedores`: Cambia en `--raised` y Cómo funciona en `--paper`).
- **Deployed live** at `https://manny.tools` (Vercel apex, DNS via Porkbun → CNAME to Vercel hash). Sister project `manny-platform` serves `app.manny.tools`. Vercel Web Analytics activo (componente oficial `@vercel/analytics/astro`). See `MEMORY/project_deployment.md` for the full topology and DNS records.

## Commands

```bash
npm run dev      # Astro dev server at http://localhost:4321
npm run build    # Static build to dist/
npm run preview  # Preview the build
```

## File structure

```
src/
├── pages/index.astro          ← entrypoint + `.page` wrapper (overflow-x: clip, NO hidden: rompe los sticky)
├── layouts/BaseLayout.astro   ← <head>, fonts, meta SEO, lang="es", <Analytics/>, JSON-LD, script de atribución de CTA
├── styles/tokens.css          ← CSS GLOBAL de toda la landing (el del artifact v2 de Juan, adaptado): tokens, .wrap, .serif/.dl/.dm/.h/.lead/.cap, .btn, y los estilos de cada sección + los mockups `.ma` (tokens de la app). Global a propósito: queda comparable con el artifact y las clases `.js …` funcionan. Ojo con colisiones de nombres cortos (.rev, .ph, .mini, .on…) en componentes nuevos: prefijar
├── styles/app.css             ← (solo lo usa Cliente) tokens y piezas del design system de la APP (artifact "Manny App" 71NTSdFSSJRRkhnFZ2adyr): Geist, índigo #4B47B8, tonos por tipo (.t-pieza…), .cmark, .tmark, .stage, .avatar, .abtn. Scope: solo dentro de .mapp
└── components/
    ├── Nav.astro              ← barra papel sticky que se esconde al bajar (.off) y vuelve al subir: isotipo + wordmark, links "Cómo funciona" / "Precio", CTA "Pide acceso" (data-cta="nav")
    ├── Hero.astro             ← H1 en 4 líneas (sube escalonado) + payoff serif + CTAs "Pide acceso" (data-cta="hero") / "Solicita una demo en vivo" (data-cta="hero-demo", data-demo marca el checkbox). Derecha: SVG con arcos.webp enmascarados por 3 pinceladas (stroke-dasharray) + figura.webp; al terminar se saca la máscara. Encima flotan 4 tarjetas de cliente de la app (.chip.ma: Lola Panadería, Raíz Pilates, Ombú Café, Estudio Norte con su estado)
    ├── Caos.astro             ← sección noche. 7 fragmentos (audio, mail, Drive, post-it...) que con el scroll se archivan como filas de la ficha de Lola; la etiqueta de origen pasa a destino. SCRIPT: --p 0→1 según scroll (track 230svh); sin JS / reduced-motion queda archivado
    ├── Cambia.astro           ← 4 casos que se tachan y su pedazo de app se ordena. ≥1100px: acordeón que se abre de a una cada 4,2 s en ronda (barra de avance en la abierta), se pausa con hover y se corta al hacer clic (no se elige al pasar el mouse). Angosto: todo abierto
    ├── ComoFunciona.astro     ← 4 pasos + app fija (track .viaje 380svh). Un solo cuadrado #pieza viaja entre slots (logo → celda → lámina → posteo). Pantallas: perfil, calendario dic 2026, pedido a diseño, aprobación. Mobile: barra de avance
    ├── Cliente.astro          ← #cliente: la vista del cliente (artifact RkiY8Cj4XMPY8hcSF4sLJL). 3 pestañas (Para revisar / Pedidos / Mi perfil) que cambian la pantalla de un celular (.mapp, color de agencia #1E6FD9 como BrandScope). Sin JS queda la 1ª pantalla
    ├── Principio.astro        ← fondo --tint, titular que se escribe letra a letra con el scroll. Debajo, 4 borradores de la app (Campaña, Calendario, Textos, Pedido a diseño) en líneas grises. Cuando la tarjeta entra entera en pantalla (IntersectionObserver): la chispa gira, "Manny está escribiendo…" titila y a los 3 s (+0,4 s por columna) se escribe el texto y el mensaje pasa a "Propuesta de Manny". Si se sube y la tarjeta queda por debajo de la pantalla, vuelve a blanco
    ├── Precio.astro           ← calculadora por marca activa (US$15 de 1 a 4, US$10 desde la 5ª, 21 = "más de 20"). Estado inicial (8 marcas) renderizado en server
    ├── Acceso.astro           ← #acceso: form (nombre, email, agencia, marcas, checkbox demo) + ficha de tu agencia que se arma en vivo. Submit real a /api/waitlist
    └── Footer.astro           ← © + redes (LinkedIn, Instagram @somos.manny)

public/
├── favicon-32.png, apple-touch-icon.png, logo.png
├── robots.txt, llms.txt
└── assets/
    ├── arcos.webp             ← capa de arcos del hero (681×788), se dibuja con máscara cónica animada
    ├── figura.webp            ← capa de la figura (mismo lienzo), encima de los arcos
    ├── pan-de-nuez.webp       ← foto de la pieza de ejemplo (800×800). Se ve en la miniatura de Cambia, en la pieza que viaja de Cómo funciona (pasos 3 y 4) y en la tarjeta del celular de Cliente
    ├── og-image.png           ← 1200×630 (todavía la oscura de v5)
    ├── manny-mark-{blue,white}.svg
    └── manny-word-{blue,white,black}.svg

api/
└── waitlist.ts                ← Vercel function: POST → insert best-effort en Supabase + aviso interno + contacto Resend + confirmación
```

Section order: **Nav → Hero → Caos → Cambia → ComoFunciona → Cliente → Principio → Precio → Acceso → Footer**.

**Todos los CTAs anclan a `#acceso`** con `data-cta` para atribución. El visitante elige demo o acceso con el checkbox del form.

**Product mockups son HTML/CSS** (Caos, Cambia, Cómo funciona, Cliente) y siguen el **design system de la app** (Geist, índigo #4B47B8, tonos por tipo): en las secciones de Juan con la clase `.ma` (tokens.css), en Cliente con `.mapp` (app.css). Todo lo que muestre la plataforma tiene que verse como la app. Excepción: mínimo 13px (el DS y el artifact usan 10–12) y tuteo (la app usa voseo). Cuando exista el producto real se cambian por capturas sin tocar estructura. Marcas ficticias: Lola Panadería, Vivero Sauce, Estudio Norte. Calendario de ejemplo: diciembre 2026, Pan de nuez sale el vie 11, Lola aprueba el mié 9.

## Layout patterns

- **`.wrap`** es el contenedor canónico: `max-width: 1248px`, gutter 24px, respeta safe-area.
- **`.js` en `<html>`** (script inline en BaseLayout) habilita los estados iniciales de las animaciones. Sin JS todo queda en su estado final.
- **Sticky + scroll**: Caos (`.txt` y `.board` sticky dentro de `.track` 230svh) y ComoFunciona (`.escena` sticky dentro de `.viaje` 380svh). Cualquier ancestro con `overflow: hidden` los rompe: usar `clip`.
- **Animation principle: cada movimiento cuenta algo** (los arcos se pintan, lo suelto se archiva, lo que deja de pasar se tacha, la pieza viaja, la hoja en blanco se escribe). Todo respeta `prefers-reduced-motion`.
- **Scripts de cliente** (uno por componente): atribución de CTA (BaseLayout), nav que se esconde (Nav), máscara de los arcos (Hero), scroll del caos (Caos), acordeón (Cambia), paso activo + pieza (ComoFunciona), pestañas del celular (Cliente), letras (Principio), calculadora (Precio), ficha + submit (Acceso). Todos progresivos.
- **Mínimo 13px** en todo texto, mockups incluidos (el diseño original traía 10–12px en los mockups; se subieron a 13).

## Copy & voice rules

The landing copy MUST respect these:

1. **Español latino neutro (tuteo).** "eliges", "diseñas", "apruebas", "tú". NO voseo ("elegís/aprobás/vos") ni tonada rioplatense ("acá", "recién") en copy visible. Decisión de Juan (2026-07-22) que reemplaza la regla anterior de voseo argentino. Imperativos: "Súmate", "Pide", "Carga", "Cuéntanos". El `lang`/`og:locale`/`inLanguage` = `es` (neutro). (OK "acá/recién" en aria-labels y comentarios.)

2. **No em-dashes (—) in user-visible copy.** Juan flagged em-dash as AI-writing tic. Replace with period (split sentences) or comma. OK in aria-labels and code comments.

3. **No prohibited phrases** (full list in `brief.md` §5 and `Docs/Comunicacion/03_MENSAJES_CLAVE.md`):
   - "potenciado por AI" / "inteligencia artificial" as selling point
   - "todo en uno" / "solución integral"
   - "transformá tu agencia" / "el futuro de las agencias"
   - "innovador" / "disruptivo" / "fácil de usar"
   - "agencia de marketing" (use "agencia creativa")

4. **AI is invisible.** The subject is always **Manny**, never "la AI". Reference: `04_VOZ_Y_TONO` section "Cómo hablar de la AI".

5. **Specific glossary preferences:**
   - "piezas" not "lote" (Juan rejected "lote" — sounds like jargon, even though brief glossary had it as preferred)
   - "agencias creativas" not "agencias de marketing"
   - "campaña" not "estrategia"
   - "Manny se hace cargo de la producción repetitiva" — the canonical framing for what Manny does, NOT "Manny produce las piezas" (which sounds AI-generative)

6. **Watch for Argentine regional connotations.** Some neutral-Spanish phrasing carries unintended weight in rioplatense. Examples flagged:
   - "Manny pone orden" → "poner orden" reads as authority/discipline ("te voy a poner orden"). Avoid framings where Manny disciplines the user.
   - When in doubt, validate the phrase doesn't drift into authority/condescension when read with rioplatense ear.

7. **First person plural ("ordenamos", "nosotros") is a valid subject** alongside "Manny". Juan picked *"Ordenamos la información, tu equipo hace lo suyo"* over *"Manny ordena…"* — feels closer, less institutional. Doesn't break the "AI invisible" rule because the subject is still humans, not "la AI".

8. **The four positioning pillars** (per `Docs/Comunicacion/03_MENSAJES_CLAVE.md` and Juan's confirmation):
   - **Brief / contexto del cliente as the core**: agencies upload notes, briefs, brand guidelines. That's what Manny processes. Not generic content.
   - **The agency keeps control of every decision.** Manny *proposes*, the agency *decides* and *edits*. Avoid "Manny propone tres direcciones" (the specific number isn't always true) — use "Manny propone direcciones".
   - **AI is invisible / the support, not the protagonist.** "Nos apoyamos en la AI para agregar valor, pero el control es de la agencia."
   - **Auto-improvement loop**: every approved piece feeds back into the perfil (ex "brief vivo"), and the next proposal gets more faithful.

## Current phase

**Acceso guiado.** CTA único "Pide acceso" (+ "Solicita una demo en vivo" en el hero). El form de `#acceso` manda `intent: 'demo'` si marcan el checkbox, si no `waitlist` (en el backend sigue llamándose así). El precio es público en la landing (sección Precio). No restaurar el CTA a `app.manny.tools/login` sin señal de Juan.

## SEO / GEO setup

The landing has a baseline configured for both traditional search and LLM-driven discovery (Generative Engine Optimization):

- **Sitemap**: auto-generated by `@astrojs/sitemap` → `/sitemap-index.xml` + `/sitemap-0.xml` at build time.
- **`public/robots.txt`**: `User-agent: *` + `Allow: /` + sitemap reference. Doesn't disallow any AI crawlers (GPTBot, ClaudeBot, PerplexityBot, Google-Extended) — the goal is to BE cited, not blocked.
- **`public/llms.txt`**: structured markdown for LLMs per [llmstxt.org](https://llmstxt.org/) spec. Encodes the 4 pillars, audience, flow, glossary. Edit this when product positioning shifts.
- **JSON-LD** in `BaseLayout.astro`: `Organization` + `WebSite` graph with logo, sameAs (LinkedIn), description, `inLanguage: 'es'`. Keep `description` aligned with `llms.txt`.
- **`og-image.png`** at `/assets/og-image.png` (1200×630, imagen oscura editorial v5). `BaseLayout.astro` defaults `ogImage = '/assets/og-image.png'`.
- **Meta**: `theme-color: #4427FF`, `og:site_name`, `og:locale: es`, canonical, Twitter card. `<html lang="es">`.

When editing copy that affects positioning (Hero H1, ComoArrancas steps, Desafio reframe), keep `llms.txt` in sync — both are read by LLMs and inconsistency degrades citation quality.

## Waitlist backend

The form is wired to a real backend (since 2026-05-10; hardened 2026-07-23):

- **Endpoint**: [api/waitlist.ts](api/waitlist.ts) — Vercel function at `/api/waitlist`. Receives `{ email, source, intent, nombre?, agencia?, marcas? }` (los opcionales no van a la tabla: viajan en el aviso interno y `nombre` como firstName del contacto Resend), validates, y guarda por **3 vías**: insert en Supabase (best-effort), aviso interno por mail, y contacto en Resend. Manda confirmación al visitante.
- **Insert best-effort (clave)**: el free tier de Supabase **pausa el proyecto tras ~7 días sin uso**, y una DB caída NO debe romper el form. Si el insert falla, el endpoint **loguea y sigue** (devuelve `ok:true` igual). La lista sobrevive en el inbox + Resend aunque la DB esté dormida. Solo email inválido (400) / método (405) devuelven error.
- **Aviso interno en TODA alta** (no solo demo): mail a `TEAM_INBOX` (`WAITLIST_NOTIFY_EMAIL`, o la dirección dentro de `RESEND_FROM_EMAIL`). Si la DB no guardó, el mail lo dice explícito (`⚠️ La DB no guardó esta alta`) — así se sabe cuándo está pausada. Es el registro a prueba de pausas.
- **Storage**: Supabase project `manny-landing` (ref `nfijzwwdqttuhusvxpui`, region `sa-east-1`), tabla `public.waitlist` con RLS enabled, sin policies (service_role bypassea). Schema: `id uuid`, `email text unique`, `source text`, `user_agent text`, `created_at timestamptz`.
- **Email provider**: Resend, dominio `manny.tools` verificado. Single Audience (no `audienceId`). Templates de confirmación inline en `api/waitlist.ts` (HTML + plaintext, estilos inline para compat de clientes de mail).
- **Demo intent**: el form manda `intent: 'demo'` si marcan el checkbox; el endpoint lo acepta → confirmación distinta ("Coordinemos una demo de Manny") + el aviso interno con asunto "Pedido de demo en vivo". `source` recibe prefijo `demo+` para queryear sin tocar schema.
- **Duplicados**: unique constraint en `email`. En `23505` devuelve `{ ok: true, alreadySignedUp: true }` y no reenvía confirmación (si la DB estaba caída no lo sabe, así que manda). El form muestra "Ya estabas en la lista...".
- **Env vars** (Production + Preview en Vercel): `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `RESEND_API` (no `_KEY`), `RESEND_FROM_EMAIL` (= `Manny <hola@manny.tools>`), `WAITLIST_NOTIFY_EMAIL` (opcional).
- **Arquitectura**: Vercel function suelta en `/api/*.ts`, NO un endpoint de Astro. Mantiene Astro como puro SSG. ⚠️ Los flujos de mail no se pueden testear localmente (las keys viven en Vercel): verificar en deploy. **Ambos flujos (waitlist + demo) testeados en prod OK el 2026-07-23.**

## Pending TODOs

- **Re-scrapear la OG**: la imagen nueva (oscura editorial) necesita forzar cache en [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/) / Facebook Sharing Debugger, sino se ve la vieja.

- **Supabase se re-pausa**: con poco tráfico el proyecto se vuelve a pausar cada ~7 días. El form ya no se rompe (best-effort), pero si se quiere conservar el registro SQL prolijo, agregar un cron liviano (Vercel Cron o GitHub Action) que toque la DB semanalmente. Opcional.

- **Submit sitemap to search engines**: register `manny.tools` in [Google Search Console](https://search.google.com/search-console) and [Bing Webmaster Tools](https://www.bing.com/webmasters), submit `https://manny.tools/sitemap-index.xml`. Bing importa (ChatGPT search corre sobre Bing). ~5 min cada uno.

- **GEO backlog** (low priority hasta que haya pilotos):
  - One-line extractive sentence en `llms.txt` ("Manny es \[categoría\] para \[audiencia\] que \[problema\]").
  - Surface qué tipo de "piezas" produce Manny (post / story / reel / banner) en el home — hoy solo vive en el glosario de `llms.txt`.
  - Diferenciación nombrada vs competidores (Jasper, Canva, Notion AI, ChatGPT) cuando el posicionamiento esté afilado.
  - Evidence/proof: nombres de agencias piloto, screenshots, case study — cuando existan pilotos.

- **Astro upgrade**: currently 5.18.x; 6.x disponible (`npx @astrojs/upgrade`). No urgente.

## Build constraints

- Lighthouse Mobile target: Performance ≥ 95, A11y ≥ 95, Best Practices ≥ 95, SEO ≥ 95 (`brief.md` §9).
- Min font size: 13px absoluto. No `text-xs` (12px), no `font-size: 11px`.
- No animation libraries; CSS-only motion. `prefers-reduced-motion` respetado globalmente en tokens.css.
- Cero JS por defecto (Astro static). El JS de cliente son scripts chicos y progresivos (ver Layout patterns); el de Acceso hace `POST /api/waitlist`. El endpoint corre como Vercel function (Node), no toca Astro. Más el bundle de Vercel Analytics (inyectado por `<Analytics/>`, solo prod).

## Common QA commands

```bash
# Voseo check: el copy es tuteo neutro, así que NO debe haber voseo (los hits válidos son aria-labels/comentarios)
grep -rEni '\b(vos|elegís|diseñás|aprobás|cargás|pedí|sumate|ordená|coordiná|ganá|subí|armá|compartí|producí|contanos|trabajás|probá|revisá|acá|recién)\b' src/ --include='*.astro'

# Em-dash check (none in user-visible copy; OK in code comments)
grep -rn "—" src/components/ src/pages/ src/layouts/ --include='*.astro'
grep -n "—" public/llms.txt   # llms.txt is also user-visible to LLMs — keep clean

# Prohibited phrases (should be empty)
grep -rEinE '(potenciado por ai|todo en uno|solución integral|transformá tu agencia|el futuro de las agencias|innovador|disruptivo|fácil de usar)' src/ --include='*.astro'

# Sub-13px font sizes (should be empty)
grep -rEn 'font-size:\s*1[012]px' src/ --include='*.astro' --include='*.css'

# "lote" check (should be empty per Juan's call)
grep -rn "lote" src/ --include='*.astro'
```

## Reference docs (repo aparte)

The strategic source of truth vive en el repo **`github.com/mannycontentautomation-cmyk/manny-docs`** (clonable con la credencial del llavero, la misma cuenta que usa `origin`):

```bash
git clone --depth 1 https://github.com/mannycontentautomation-cmyk/manny-docs.git
```

Los docs de copy están en `Docs/Comunicacion/`. Para cualquier decisión de posicionamiento/voz, clonar y leer en vez de asumir. **Dos trampas de copy que salen de ahí** (aplican a toda superficie): (1) Manny NO es herramienta de diseño (el diseño lo hace la agencia; Manny ordena el pedido a diseño); (2) "la información en un solo lugar" está marcada como verdad a medias (el valor es que el contexto *viaje y se use*, no que se guarde). Mensaje raíz: *"El cuello de botella no es la creatividad. Es la coordinación."* Categoría: *"la torre de control de la agencia de contenido."*

Most useful for copy decisions:
- `Docs/Comunicacion/01_POSICIONAMIENTO.md` — positioning, audience, category framing
- `Docs/Comunicacion/03_MENSAJES_CLAVE.md` — **best doc for copy.** Mensaje raíz, 4 pilares, mensajes por segmento × funnel stage, frases prohibidas con alternativa
- `Docs/Comunicacion/04_VOZ_Y_TONO_EXTERNO.md` — voice rules per channel
- `Docs/Comunicacion/07_COMPETENCIA_Y_DIFERENCIACION.md` — how to position vs competitors

Design handoff: comp Figma `Landing_design` (`i3ZYmyBqNw7W7rrMc0sd8b`). El handoff editorial viejo (Landing.jsx prototype, tokens.css, SVG assets) vivía en la máquina de Juan; los SVG ya están en `public/assets/`.

**OG image**: se genera a mano (no hay script en el repo). Template HTML que matchea el look oscuro editorial (grid, logo blanco mark+word, Instrument Serif blanco + italic `#A89EFF`, Instrument Sans para audiencia) renderizado a 1200×630 con Playwright. Copy actual: *"El sistema que ordena el trabajo de todos tus clientes."* + *"Para agencias creativas, estudios y freelancers."* Al cambiarla, re-scrapear cache en LinkedIn Post Inspector / FB Debugger.

When `brief.md` and `Docs/Comunicacion/` disagree, prefer the docs (they're more recent). When current implementation and either disagree, the implementation reflects Juan's most recent decisions — see CLAUDE memory entries for context.
