# jhonorozco.com

Sitio personal de **Jhon Orozco**: Ingeniería de Sistemas, integración de plataformas, automatización de procesos y desarrollo de software. Contenido en español, sin base de datos: todo el contenido vive como datos estáticos en [data.tsx](data.tsx).

🌐 **Sitio en producción:** https://jhonorozco.com

![Portafolio de Jhon Orozco](public/imagen-portafolio-jhonorozco.png)

## Rutas

| Ruta | Descripción |
| --- | --- |
| `/` | Home: hero tipo terminal, problemas que resuelve, soluciones, proceso, portafolio, testimonios, FAQ, presentación profesional y contacto. |
| `/sobre-mi` | Trayectoria, experiencia, educación, habilidades y proyectos personales. |
| `/soluciones` | Detalle de cada solución en una sola página, con anclas por `slug` (p. ej. `/soluciones#integracion-de-sistemas`). |

Además: página 404 personalizada ([app/not-found.tsx](app/not-found.tsx)).

## Funcionalidades

- **Hero tipo terminal** ([components/terminal-hero.tsx](components/terminal-hero.tsx)).
- **Paleta de comandos** (`cmdk` + Radix Dialog): navegación rápida por el sitio ([components/command-palette.tsx](components/command-palette.tsx)).
- **Modo claro/oscuro** con `next-themes`.
- **Formulario de contacto** con validación (react-hook-form + zod) y envío vía Web3Forms, con honeypot anti-spam.
- **Descarga del CV** en PDF (`public/CV_Ing_Jhon_Dayron_Orozco_Meneses.pdf`).
- **Modo mantenimiento**: `MAINTENANCE_MODE` en [lib/site-config.ts](lib/site-config.ts) muestra una página de mantenimiento en todo el sitio (requiere rebuild/redeploy).
- **SEO**: metadatos Open Graph y canonical ([lib/seo.ts](lib/seo.ts)), `sitemap.ts`, `robots.ts`, `manifest.ts`, imagen `og-image.png` y JSON-LD (`Person`, `Service`).
- **Google Analytics (gtag)** cargado en [app/layout.tsx](app/layout.tsx). Tenlo en cuenta por privacidad/consentimiento.

## Tecnologías

- **Next.js 16** (App Router) con **exportación estática** (`output: "export"` en [next.config.mjs](next.config.mjs)): no hay Route Handlers, SSR ni middleware.
- **React 18** y **TypeScript**.
- **Tailwind CSS 3** + **shadcn/ui** sobre **Radix UI**, `lucide-react` para iconos y `embla-carousel` para carruseles.
- **next-themes**, **cmdk**, **react-hook-form** + **zod**.
- **sharp** para optimizar imágenes (script `optimize-images`).

## Estructura

```
app/                  rutas (App Router), layout, sitemap, robots, manifest, 404
components/           secciones del home
components/sobre-mi/  secciones de /sobre-mi
components/soluciones/ detalle de soluciones
components/ui/        primitivas shadcn/ui
components/shared/    helpers de layout (container, title)
data.tsx              contenido del sitio (textos, servicios, portafolio, FAQ...)
lib/                  utilidades, SEO y configuración del sitio
public/               imágenes, CV, CNAME
scripts/              scripts de utilidad (optimize-images)
```

**Contenido como datos:** casi todo el texto se edita en [data.tsx](data.tsx) sin tocar componentes.

## Variables de entorno

Copia el ejemplo y completa el valor:

```bash
cp .env.example .env.local
```

| Variable | Descripción |
| --- | --- |
| `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` | Access key de [Web3Forms](https://web3forms.com). Se usa desde el cliente, por lo que debe llevar el prefijo `NEXT_PUBLIC_` y **no es un secreto**. |

> Al ser una variable `NEXT_PUBLIC_`, se incrusta en el bundle **en tiempo de build**. Para producción debe estar disponible en el paso `next build` del workflow de despliegue (por ejemplo, como *repository variable* o *secret* de GitHub pasada con `env:`); de lo contrario el formulario no funcionará en el sitio publicado.

## Instalación y uso

Requisitos: **Node.js 20+** y npm.

```bash
git clone https://github.com/Jhondao/Jhonorozco.com.git
cd Jhonorozco.com
npm install
cp .env.example .env.local
npm run dev            # http://localhost:3000
```

Scripts:

```bash
npm run dev              # servidor de desarrollo
npm run build            # build de producción (genera ./out)
npx serve out            # sirve el build estático localmente
npm run lint             # ESLint
npm run optimize-images  # redimensiona/comprime PNG/JPG de /public (>150 KB, ancho máx. 1000px)
npm run optimize-images -- public/foto.png   # solo archivos concretos
```

> `npm run start` (`next start`) no aplica con `output: "export"`; usa `npx serve out`.

No hay suite de tests configurada en este repositorio.

## Despliegue

Se despliega a **GitHub Pages** con dominio propio. [.github/workflows/nextjs.yml](.github/workflows/nextjs.yml) usa Node 20, ejecuta `next build` y publica `./out` en cada push a `master`. El dominio se declara en [public/CNAME](public/CNAME) (vive en `public/` para que se copie a `./out`).

## Colaboración con Claude

El repositorio incluye workflows de Claude Code (`claude.yml`, `claude-code-review.yml`) y una guía para agentes en [CLAUDE.md](CLAUDE.md).
