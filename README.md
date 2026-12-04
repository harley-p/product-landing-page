# Pulso Training

Sitio de **Pulso Training**, la aplicación web de CETEMIN Training que integra:

- **Semáforo de cursos:** inscritos pagados frente al punto de equilibrio.
- **Agenda automática de plazos:** hitos de cada curso y sus vencimientos.
- **Catálogo comercial:** información de venta para asesores, con mensajes de WhatsApp.

Proyecto High Potential 2026 · Code 201 (EnterTechSchool).

🌐 **Sitio publicado:** https://harley-p.github.io/product-landing-page/

## Páginas

| Página | Contenido |
|---|---|
| `index.html` | Inicio: hero, módulos, portafolio, preguntas y formulario validado |
| `precios.html` | Catálogo de cursos con precio, preventa y botón de WhatsApp |
| `faq.html` | Preguntas frecuentes con sidebar de categorías |

## Avance por laboratorio

- **Lab 01:** HTML semántico, accesibilidad y formulario de contacto.
- **Lab 02:** Flexbox y diseño responsivo mobile-first con 3 breakpoints (móvil, tablet ≥640px, escritorio ≥1024px).
- **Lab 03:** CSS Grid: catálogo 1 → 2 → 4 columnas, `auto-fit` + `minmax` y `grid-template-areas` en la FAQ.
- **Lab 04:** tokens de diseño con CSS Variables, formulario con validación nativa y flujo Git con rama `feature/form-validado` y Pull Request.

## Tokens de diseño (CSS Variables)

Definidos una sola vez en `:root` (`css/styles.css`) y aplicados con `var(--token)`. El modo oscuro solo cambia sus valores.

| Token | Valor | Dónde se usa |
|---|---|---|
| `--color-primary` | `#13294b` | Títulos, logo, borde de testimonios |
| `--color-accent` | `#f5b301` | Botones, badges, foco del teclado, borde de tarjetas |
| `--color-accent-soft` | `rgba(245,179,1,0.08)` | Fondo de la tarjeta destacada del catálogo |
| `--color-on-accent` | `#13294b` | Texto encima del amarillo |
| `--color-link-hover` | `#8a6100` | Enlaces del menú y footer al pasar el mouse |
| `--color-text` | `#1b2333` | Texto base |
| `--color-bg` | `#ffffff` | Fondo de la página e inputs |
| `--color-bg-soft` | `#f3f5f9` | Footer, tarjetas, sidebar de la FAQ, sectores |
| `--color-border` | `#d9dee8` | Tarjetas, inputs, separadores de la FAQ |
| `--color-error` | `#c62828` | Borde de campos inválidos del formulario |
| `--font-text` | `system-ui, -apple-system, "Segoe UI", sans-serif` | Tipografía de todo el sitio |
| `--font-size` | `16px` | Texto base |
| `--font-size-title` | `28px` | `h1` de páginas internas y precios del catálogo |
| `--font-size-hero` | `2.4rem` | Título principal del inicio |
| `--space-xs` / `--space-sm` / `--space-md` / `--space-lg` | `4px` / `8px` / `16px` / `32px` | `gap`, `padding` y márgenes |
| `--radius` / `--radius-lg` / `--radius-pill` | `8px` / `12px` / `999px` | Tarjetas e inputs / foto del hero / badge |
| `--shadow-sm` | `0 1px 3px rgba(0,0,0,0.08)` | Tarjetas en reposo |
| `--shadow-md` | `0 4px 12px rgba(0,0,0,0.12)` | Tarjetas y botones al pasar el mouse |

## Validaciones del formulario (HTML nativo, sin JavaScript)

| Campo | Atributos | Error nativo cuando… |
|---|---|---|
| Nombre | `required` `minlength="3"` | Está vacío o tiene menos de 3 caracteres |
| Correo | `type="email"` `required` | Está vacío o no tiene `@` y dominio |
| Celular | `type="tel"` `pattern="9[0-9]{8}"` `required` | No son 9 dígitos que empiezan con 9 (el `title` explica el formato) |
| Motivo | `<select required>` con primera opción `value=""` | No se elige un motivo real |
| Curso relacionado | `<select>` opcional | — |
| Fecha preferida | `type="date"` opcional | Calendario nativo del navegador |
| Mensaje | `required` `minlength="10"` | Está vacío o tiene menos de 10 caracteres |
| Consentimiento | `<input type="checkbox" required>` | No se marca la casilla |

## Historias de usuario adicionales

**HU-01 · Curso relacionado**
Como asesor que reporta un dato desactualizado, quiero indicar a qué curso del catálogo se refiere, para que la Jefatura lo corrija sin tener que preguntarme.
- Dado que abro el formulario, cuando despliego "Curso relacionado", entonces veo los 4 cursos del catálogo y la opción "Ninguno en particular".
- El campo es opcional: puedo enviar sin elegir un curso.

**HU-02 · Fecha preferida de contacto**
Como usuario que solicita acceso, quiero indicar qué día prefiero que me contacten, para coordinar según mi agenda.
- Dado que hago clic en "Fecha preferida de contacto", entonces el navegador muestra un calendario.
- El campo es opcional y solo acepta fechas válidas.

## Flujo Git del Lab 04

1. Commit de los tokens CSS en `main`.
2. Rama `feature/form-validado` con el formulario validado y este README.
3. Push de la rama, Pull Request en GitHub, revisión del diff y merge.
4. `git checkout main` + `git pull` para sincronizar.

## Tecnologías

- HTML5 semántico y accesible (`alt`, `aria-label`, `aria-current`, `label for/id`)
- CSS Variables (tokens de diseño, modo claro y oscuro)
- Flexbox y CSS Grid, mobile-first
- Validación nativa de formularios
- JavaScript básico para el botón de tema

## Créditos

- Iconos de redes: [SVG Repo](https://www.svgrepo.com/). Iconos de características y FAQ: diseño propio.
- Fotos: [Unsplash](https://unsplash.com/).
