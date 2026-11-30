# jhonorozco.com

Sitio personal de Jhon Orozco — Ingeniería de Sistemas, integración de plataformas, automatización de procesos y desarrollo de software. Construido con **Next.js (App Router)**, **React 18** y **Tailwind CSS**. Contenido en español, sin base de datos: todo el contenido vive como datos estáticos en [data.tsx](data.tsx).

## Rutas

- `/` — home: hero, problemas que resuelve, soluciones, portafolio, testimonios, contacto.
- `/sobre-mi` — trayectoria, experiencia, educación y proyectos personales.
- `/soluciones/[slug]` — detalle de cada solución listada en el home.

## Tecnologías

- **Next.js** con **exportación estática** (`output: "export"` en [next.config.mjs](next.config.mjs)) — no hay Route Handlers, SSR ni middleware, porque el sitio se despliega como archivos estáticos.
- **Tailwind CSS**, con componentes de **shadcn/ui** sobre **Radix UI**.
- **next-themes** para modo oscuro.
- **react-hook-form + zod** para el formulario de contacto.

## Formulario de contacto

[components/contact-form.tsx](components/contact-form.tsx) envía el formulario directamente desde el navegador a [Web3Forms](https://web3forms.com) (no hay backend propio, por diseño: el sitio es 100% estático). Necesita una variable de entorno:

```bash
NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=tu_access_key
```

Las access keys de Web3Forms están pensadas para ser públicas (se usan desde el cliente), no son un secreto.

## Instalación y uso

```bash
git clone https://github.com/Jhondao/Jhonorozco.com.git
cd Jhonorozco.com
npm install
cp .env.example .env   # si existe; si no, crea .env con la variable de arriba
npm run dev            # http://localhost:3000
```

Scripts disponibles:

```bash
npm run dev              # servidor de desarrollo
npm run build            # build de producción (genera ./out)
npm run start            # sirve el build de producción
npm run lint             # next lint
npm run optimize-images  # optimiza las imágenes en /public
```

No hay suite de tests configurada en este repositorio.

## Despliegue

El sitio se despliega a **GitHub Pages** con dominio propio. [.github/workflows/nextjs.yml](.github/workflows/nextjs.yml) construye el sitio con `next build` y publica el contenido de `./out` en cada push a `master`. El dominio personalizado se declara en [public/CNAME](public/CNAME), que Next.js copia a `./out` en cada build (por eso vive ahí y no en la raíz del repo: solo lo que está en `public/` se incluye en la exportación estática).
