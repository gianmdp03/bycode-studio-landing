# Créditos y Procedencia de Recursos Visuales y Tipografías

Todos los recursos utilizados en **Bycode Studio** y sus tres demos están alojados localmente en el repositorio y no dependen de servidores de imágenes ni CDNs de fuentes externos en producción.

## 1. Tipografías (Autoalojadas en `public/fonts/`)

Todas las tipografías fueron descargadas en formato WOFF2 variable/optimizado (subconjuntos `latin` y `latin-ext`) mediante `impeccable font-fetch` desde el catálogo de Google Fonts bajo licencias abiertas compatibles con uso comercial (SIL Open Font License 1.1):

| Sitio | Familia | Licencia | Directorio local |
|---|---|---|---|
| Bycode Studio (`/`) | Bricolage Grotesque (Variable 600–700) | SIL OFL 1.1 | `public/fonts/studio/` |
| Bycode Studio (`/`) | Onest (Variable 400–600) | SIL OFL 1.1 | `public/fonts/studio/` |
| Demo Salud (`/demos/salud`) | Source Serif 4 (Variable 500–600) | SIL OFL 1.1 | `public/fonts/salud/` |
| Demo Salud (`/demos/salud`) | Lexend (Variable 400–600) | SIL OFL 1.1 | `public/fonts/salud/` |
| Demo Profesional (`/demos/profesional`) | Bodoni Moda (400) | SIL OFL 1.1 | `public/fonts/profesional/` |
| Demo Profesional (`/demos/profesional`) | Schibsted Grotesk (Variable 400–600) | SIL OFL 1.1 | `public/fonts/profesional/` |
| Demo Gastronomía (`/demos/gastronomia`) | Bitter (Variable 600–700) | SIL OFL 1.1 | `public/fonts/gastronomia/` |
| Demo Gastronomía (`/demos/gastronomia`) | Karla (Variable 400–600) | SIL OFL 1.1 | `public/fonts/gastronomia/` |

## 2. Fotografías editoriales generadas a medida (`src/assets/`)

Generadas específicamente para las tres demos ilustrativas mediante la herramienta autorizada `image-generator` de Antigravity, sin marcas de terceros ni derechos restringidos, y optimizadas en tiempo de build con `astro:assets` (AVIF + WebP + fallback):

- **Demo Salud (`src/assets/salud/`):**
  - `hero-clinic.jpg`: Consultorio odontológico/médico luminoso.
  - `facility-lounge.jpg`: Recepción y sala de espera en travertino y luz natural.
  - `doctor-1.jpg`, `doctor-2.jpg`, `doctor-3.jpg`: Retratos editoriales ilustrativos de profesionales (identificados en pantalla como perfiles ilustrativos).
- **Demo Profesional (`src/assets/profesional/`):**
  - `hero-architecture.jpg`: Residencia contemporánea en hormigón, caliza y terracota.
  - `project-barranca.jpg`: Proyecto conceptual Casa Barranca.
  - `project-caliza.jpg`: Proyecto conceptual Pabellón Caliza.
- **Demo Gastronomía (`src/assets/gastronomia/`):**
  - `hero-roastery.jpg`: Mesa de café de especialidad y laminados de masa madre.
  - `roastery-craft.jpg`: Tueste artesanal de granos en bandeja de bronce.
  - `item-croissant.jpg`, `item-limonada.jpg`, `item-medialunas.jpg`: Fotografías editoriales individuales de carta (sin repetición entre productos).

## 3. Láminas técnicas vectoriales, íconos, capturas y Open Graph (Creación propia)

- **Láminas arquitectónicas SVG (`public/arch/`):** `project-dique.svg` y `project-serrano.svg` — cortes arquitectónicos ortogonales vectoriales diseñados a medida para los proyectos conceptuales de Estudio Surco.
- **Capturas reales de demos (`src/assets/studio/`):** `demo-salud.png`, `demo-profesional.png`, `demo-gastronomia.png` — capturadas mediante Playwright sobre el build real de cada demo y optimizadas por `astro:assets` en la landing principal.
- **Imágenes Open Graph 1200×630 (`public/og/`):** `studio.png`, `salud.png`, `profesional.png`, `gastronomia.png` — generadas localmente con Playwright y las tipografías propias de cada identidad.
- **Identidad visual oficial Bento Grid (`public/brand/` y `public/`):** SVGs geométricos puros (`studio-horizontal-color.svg`, `studio-horizontal-on-dark.svg`, `studio-symbol-color.svg`, `studio-glyph-color.svg`, `studio-glyph-on-dark.svg`, `studio-stacked-color.svg` y variantes monocromáticas/impresión) junto con el pack web/PWA (`favicon.ico`, `favicon.svg`, `favicon-16/32/48.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `maskable-512.png`, `site.webmanifest`) copiados directamente del kit oficial de Bycode Studio.
- **Nota de investigación visual:** ninguna captura de Inspo MCP fue utilizada como recurso gráfico definitivo.
