# DESIGN.md — Sistemas de Diseño Implementados en Bycode Studio

Este documento registra las decisiones artísticas, tokens cromáticos, tipografías locales, escalas y reglas de interacción **efectivamente implementadas** en el código fuente tras la investigación con Inspo MCP, UI UX Pro Max e Impeccable y la ronda de crítica visual en navegador.

Cada una de las cuatro webs posee un sistema de diseño independiente y aislado en su propia hoja Tailwind CSS v4 (`src/styles/*.css`) y directorio de fuentes (`public/fonts/*`).

---

## 1. Bycode Studio (`/`) — Taller de Ingeniería Editorial

- **Archivo de estilos:** `src/styles/studio.css`
- **Dirección artística:** Papel técnico cálido (`#F5F4F0`) combinado con bloques de grafito profundo (`#111315`) y azul cobalto de plano técnico (`#1543E0`). Composición asimétrica con filetes de 1px y placa técnica interactiva en el primer viewport.
- **Tipografías locales WOFF2:**
  - Display: `Bricolage Grotesque` (600–700, `39,9 KB` latin)
  - Cuerpo / UI: `Onest` (400–600, `33,0 KB` latin, `tabular-nums` para precios)
- **Tokens principales:**
  - Fondo: `#F5F4F0` | Superficie: `#FFFFFF` | Banda suave: `#EAE8E1`
  - Tinta principal: `#111315` | Secundaria: `#4A4F57` | Borde: `#D4D1C8`
  - Primario: `#1543E0` (hover `#0F34B8`, suave `#E7EDFF`)
  - Bloque oscuro (Autoridad SaaS / Resumen / Footer): `#111315` / `#1A1D21` con texto `#F5F4F0` y `#B4B8C0`
  - Acción WhatsApp directa: `#126B3F` | Marcador prioridad: `#C2410C`
- **Patrones clave:** Tabla asimétrica de servicios con preselección directa del presupuestador, galería con capturas reales optimizadas en AVIF/WebP de las tres demos, presupuestador interactivo en isla Preact (`client:visible`) con fallback `<noscript>`, FAQ nativo `<details>`.

---

## 2. Demo Salud (`/demos/salud`) — Clínica Albor

- **Archivo de estilos:** `src/styles/salud.css`
- **Dirección artística:** Luz de consultorio botánico-clínico. Calma visual, alta legibilidad para pacientes y calidez humana en alabastro mineral y verde eucalipto profundo.
- **Tipografías locales WOFF2:**
  - Display: `Source Serif 4` (500–600, `49,8 KB` latin)
  - Cuerpo / UI: `Lexend` (400–600, `38,8 KB` latin)
- **Tokens principales:**
  - Fondo: `#F4F7F5` | Superficie: `#FFFFFF` | Suave: `#E4EEE9`
  - Tinta: `#12312B` | Secundaria: `#3D5A53` | Borde: `#C9DAD3`
  - Primario: `#0D5C52` (hover `#09463E`) | Acento arena: `#8E5B24` (suave `#F6ECE0`)
- **Patrones clave:** Índice de 6 especialidades con salto directo al selector de turnos, perfiles ilustrativos con fotografía editorial, formulario de solicitud simulada sin recolección de datos médicos sensibles, FAQ nativo.

---

## 3. Demo Servicios Profesionales (`/demos/profesional`) — Estudio Surco

- **Archivo de estilos:** `src/styles/profesional.css`
- **Dirección artística:** Monografía arquitectónica de alto contraste en carbón mineral (`#141312`) alternado con piedra caliza cruda (`#EBE7DF`) y terracota de horno (`#E27952` sobre oscuro / `#A8431F` sobre claro).
- **Tipografías locales WOFF2:**
  - Display: `Bodoni Moda` (400, `14,2 KB` latin — adoptada tras crítica de Impeccable en reemplazo de `Instrument Serif`)
  - Cuerpo / Fichas: `Schibsted Grotesk` (400–600, `45,8 KB` latin)
- **Tokens principales:**
  - Oscuro: `#141312` / `#1D1B19` | Tinta: `#F4F1EA` / `#B9B3A8` | Borde: `#33302B`
  - Caliza: `#EBE7DF` / `#F7F5F0` | Tinta: `#161513` / `#4E4A44` | Borde: `#CCC5B8`
  - Acento terracota: `#E27952` (oscuro) / `#A8431F` (claro)
- **Patrones clave:** Fotografía arquitectónica de gran formato + láminas de corte arquitectónico vectoriales, fichas técnicas interactivas en `<dialog>` nativo accesible (con cierre Escape y retorno de foco) y consulta prellenada desde cada obra.

---

## 4. Demo Gastronomía (`/demos/gastronomia`) — Tostadero Bruma

- **Archivo de estilos:** `src/styles/gastronomia.css`
- **Dirección artística:** Tostadero artesanal y panadería viva de masa madre. Cálida, luminosa y apetitosa, con jerarquía de carta clara y precios tabulares legibles.
- **Tipografías locales WOFF2:**
  - Display: `Bitter` (600–700, `33,4 KB` latin)
  - Cuerpo / Carta: `Karla` (400–600, `23,7 KB` latin, `tabular-nums`)
- **Tokens principales:**
  - Fondo: `#FBF5EC` | Superficie: `#FFFDF9` | Cálido: `#F2E7D5`
  - Tinta espresso: `#231710` | Secundaria: `#5B463A` | Borde: `#DECDB5`
  - Primario caramelo tostado: `#9E3E14` (hover `#7E300E`) | Botánico: `#2E4A33`
- **Patrones clave:** Carta de 14 productos en 4 categorías con filtros instantáneos en TypeScript nativo (`aria-pressed`, foco preservado, sin salto de scroll, catálogo completo sin JS), consulta contextual por producto y reserva de mesa simulada con validación de fecha.

---

## 5. Sistema unificado de Modo Claro y Modo Oscuro

Las cuatro webs (y `/404`) comparten un motor de tema sin parpadeo ([ThemeInitScript.astro](file:///d:/Documentos/GitHub/bycode-studio/src/components/common/ThemeInitScript.astro), [ThemeToggle.astro](file:///d:/Documentos/GitHub/bycode-studio/src/components/common/ThemeToggle.astro) y [theme.ts](file:///d:/Documentos/GitHub/bycode-studio/src/scripts/theme.ts)) sincronizado mediante `localStorage` (`bycode-theme`) y `color-scheme` nativo del navegador:

- **Botón visible en todas las páginas:** ubicado en el header (tanto en escritorio como en móvil, `>= 44×44px`, con ícono Sol/Luna y estado accesible `aria-pressed`).
- **Paletas oscuras dedicadas y verificadas WCAG 2.2 AA (`>= 4.8:1`):**
  - **Bycode Studio (`/`):** Grafito plano `#0E1013` / `#16191F`, tinta `#F2F1EC` / `#B5BBC6`, botón cobalto `#3B6BF5`, enlaces `#8EB0FF`.
  - **Clínica Albor (`/demos/salud`):** Eucalipto nocturno `#0C1816` / `#132420`, tinta `#ECF4F1` / `#B0CFC6`, primario `#177E70`, acento `#72D6C5` / `#E2B078`.
  - **Estudio Surco (`/demos/profesional`):** Oscuro por defecto en basalto y carbón `#141312` / `#1B1917` con terracota `#E27952`; modo claro en piedra caliza `#F5F2EB` / `#EAE4D8` con terracota profunda `#A8431F`.
  - **Tostadero Bruma (`/demos/gastronomia`):** Espresso tostado `#17110D` / `#211813`, tinta crema `#FBF3E8` / `#D5C2AE`, caramelo `#BA4E1F` / `#F29B6B`, hoja pistacho `#2E5A38` / `#9AD3A5`.

## 6. Refinamientos aplicados tras la crítica visual (Fase 5)
1. **Impeccable Detector (`0` hallazgos finales):** reemplazo de `Instrument Serif` por `Bodoni Moda` en `/demos/profesional` para eliminar la única advertencia `overused-font`.
2. **Equilibrio del primer viewport:** ajuste de escala H1 y relación `aspect-[4/3]` en las fotografías hero de Clínica Albor y Tostadero Bruma para nivelar columnas en escritorio (1440×900) y mejorar el encuadre móvil (375×812).
3. **Placa de demos en hero de Bycode Studio:** conversión de píldoras envueltas en una grilla simétrica de 3 columnas con subetiqueta de sector.
4. **Barra de identificación de demo (`DemoBanner`):** compactación de padding vertical en pantallas móviles sin perder legibilidad ni área táctil.
