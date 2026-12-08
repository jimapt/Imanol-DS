# ADR-001 · Alcance y principios

- **Creado por:** Imanol
- **Fecha:** 9 de diciembre de 2026

## Estado

Propuesto.

## Contexto

**Imanol-DS** es el sistema de diseño de **Osaki**, una app de salud. Cada persona tiene en Osaki su portal: recetas y medicación, análisis y chequeos, citas, notas de sus consultas, una conversación con un agente de IA sobre cómo se siente y un **panel de datos y métricas** para seguir sus objetivos de revisiones al año.

Cómo está hecho hoy:

- **Una sola marca**, Osaki.
- **Web**, con React y TypeScript (Vite).
- **Componentes propios**, sin librerías de componentes.
- **Tailwind** para los estilos y **Tabler Icons** para los iconos.
- **Storybook** para ver y documentar los componentes.

La auditoría de `docs/audit.md` (secciones 1 a 5) muestra que, sin reglas, el sistema ya empieza a separarse:

- **Los colores no tienen nombre propio.** Los componentes y la pantalla del asistente usan directamente la paleta de Tailwind (`teal-600`, `gray-500`…). El color principal está repetido en varios archivos (sección 3.3), y para el texto secundario hay tres grises distintos con el mismo papel (sección 5.4).
- **Lo que no es un componente se copia, y la copia sale distinta.** La cabecera y el icono con fondo de la pantalla del asistente copian la Card con otro radio y otro gris. La burbuja de mensaje, el estado vacío y el separador se escribieron dentro de la pantalla, sin historia en Storybook (sección 5.2).
- **Los nombres no son coherentes.** Badge usa `color` y Button usa `variant`; Badge no tiene `lg`; la pantalla usa `icono` y `texto` donde los componentes usan `icon` y `children` (secciones 4 y 5.3).
- **Hay valores sueltos.** Por ejemplo, el tamaño y el grosor de los iconos, o radios que no usa ningún componente (secciones 3.1 y 5.1).
- **La accesibilidad depende de acordarse.** El botón de solo icono necesita `aria-label`, pero nada obliga a ponerlo (sección 4, punto 5).

La rama `antes` guarda esta foto del sistema, sin reglas, para compararla más adelante.

Hace falta decidir qué cubre Imanol-DS y qué reglas tiene que cumplir todo lo que se construya con él. Tanto las personas como los agentes de IA deben poder comprobar esas reglas sin interpretarlas.

## Decisión

### Alcance

**Dentro de Imanol-DS:**

- **Fundamentos (tokens):** color, tipografía, espacios, radios, sombras y tamaños de icono.
- **Componentes genéricos:** Button, Input, Card, Badge y los que vengan (selector, casilla, aviso, separador, estado vacío…).
- **Componentes de Osaki:** burbuja de mensaje, tarjeta de medicación y receta, resultado de análisis, cita, grabadora y bloc de notas, objetivo de revisión con su progreso.
- **Gráficos y métricas del panel.**
- **Documentación:** Storybook, `docs/componentes.md` y los ADR de `docs/adr/`.

**Fuera de Imanol-DS (por ahora):**

- La app móvil nativa: Imanol-DS es solo para web.
- El modo oscuro.
- Más de una marca: Imanol-DS es solo para Osaki.
- Las pantallas. Viven en `src/screens/` y *usan* el sistema, pero no forman parte de él.

### Tokens con nombre por función

Los colores se nombran por **para qué sirven**, no por cómo son: `primary`, `danger`, `success`, `warning`, `info`, `text`, `text-muted`, `border` y `surface`. Así se puede cambiar un color sin cambiar su nombre en ningún componente. Los valores concretos de cada token (por ejemplo, si `primary` sigue siendo teal) se decidirán en otro ADR.

### Principios

Cada principio dice cómo se comprueba, para que una persona o un agente pueda saber si se cumple sin tener que interpretarlo.

**1. Todo valor visual sale de un token.**
Los componentes (`src/components/`) y las pantallas (`src/screens/`) no escriben colores de la paleta de Tailwind (`teal-600`, `gray-500`…), ni colores en hexadecimal, ni medidas en `px`, ni valores entre corchetes (`[…]`). Usan los tokens del sistema (`bg-primary`, `text-muted`…). Los espacios, radios y tamaños de texto salen de la escala definida en el sistema, y los tamaños de icono, de un token por tamaño (`sm`, `md`, `lg`).
*Cómo se comprueba:* buscar en `src/components/` y `src/screens/` nombres de la paleta de Tailwind (`-teal-`, `-gray-`, `-red-`…), `#` seguido de un color, `px` y `[`. No debe salir ninguno.

**2. Las pantallas solo usan componentes; nada se copia.**
Si una pantalla necesita una pieza visual que no existe (una burbuja, un estado vacío, un separador), primero se crea en `src/components/` y después se usa. Las pantallas solo colocan componentes y deciden cómo se reparten por la página (`flex`, `grid`, huecos). No dan estilo propio a nada, ni cambian por fuera cómo se ve un componente con `className`.
*Cómo se comprueba:* en `src/screens/` solo hay clases de colocación (`flex`, `grid`, `gap-*`, `flex-1`…). No aparecen clases de color, borde, radio ni sombra, y ningún componente recibe un `className` que cambie su aspecto.

**3. Todos los componentes hablan el mismo idioma.**
- Las props van en inglés y se llaman igual en todos: el estilo es siempre `variant`, el tamaño es siempre `size` con `sm` / `md` / `lg`, y el icono es siempre `icon` (el componente de Tabler, no el elemento).
- Los valores con significado se llaman igual en todos los componentes: `primary`, `danger`, `success`, `warning`, `info`, `neutral`.
- Las explicaciones, los comentarios y la documentación van en español.

*Cómo se comprueba:* en las `interface …Props` de `src/components/` el estilo nunca se elige con otra prop que no sea `variant` (por ejemplo, `color`), y ninguna prop se llama en español (por ejemplo, `icono`). Todo componente con tamaños acepta `sm`, `md` y `lg`. Un mismo significado (por ejemplo, peligro) tiene el mismo nombre en todos los componentes.

**4. Todo cumple WCAG 2.2 nivel AA.**
- El texto tiene un contraste mínimo de 4,5:1 con su fondo, y los bordes y los iconos que se usan para entender o manejar algo, de 3:1.
- Todo se puede usar con el teclado, y el foco siempre se ve.
- El color nunca es la única pista: un estado siempre se dice también con texto o con un icono.
- Todo control sin texto visible (por ejemplo, un botón de solo icono) tiene un nombre accesible (`aria-label`), y TypeScript lo exige.
- Las zonas que se pueden pulsar miden al menos 24 × 24 px.

*Cómo se comprueba:*
- calcular el contraste de cada pareja de tokens de texto y fondo;
- recorrer cada historia de Storybook solo con el teclado (Tab, Enter, Espacio);
- comprobar que, sin `aria-label`, un botón de solo icono no compila.

**5. Cada componente está documentado, en una sola fuente.**
Todo componente de `src/components/` llega en la misma PR con:
- su historia de Storybook (`Componente.stories.tsx`), que enseña cada variante, cada tamaño y cada estado (con icono, con error, desactivado…);
- su fila en `docs/componentes.md`.

Lo que se documenta en `docs/` no se copia en ningún otro sitio: Storybook lo lee de ahí.
*Cómo se comprueba:*
- cada archivo `src/components/X.tsx` tiene su `X.stories.tsx`;
- cada valor de `variant`, `size` y de cada estado aparece en al menos una historia;
- cada componente tiene su fila en `docs/componentes.md` con ✅ en Storybook.

## Consecuencias

**Lo que ganamos:**

- **Cambiar un color o un tamaño se hace en un solo sitio**, el token, y llega a todos los componentes y pantallas.
- **Las pantallas se parecen entre sí**, porque solo pueden usar piezas del sistema.
- **Un agente de IA sabe qué hacer sin adivinar:** las reglas se pueden comprobar, y los nombres son los mismos en todos los componentes.
- **Osaki se puede usar con lector de pantalla, con teclado y con poca vista**, algo importante en una app de salud.

**Lo que cuesta:**

- **Hay que crear los tokens** (en `src/index.css`, con `@theme` de Tailwind) antes de seguir con más componentes.
- **Hay que adaptar lo que ya existe:**
  - Los cuatro componentes usan hoy colores de la paleta de Tailwind: hay que pasarlos a tokens.
  - Badge cambia `color` por `variant` y gana el tamaño `lg`.
  - El Button de solo icono tiene que exigir `aria-label`.
  - Hay que revisar el uso de `className` en Input.
- **La pantalla del asistente incumple los principios 1, 2 y 3.** Para que los cumpla hacen falta nuevos componentes (burbuja de mensaje, estado vacío, separador, icono con fondo). La versión de hoy se queda como está en la rama `antes`.
- **Crear algo nuevo lleva más pasos** (token, componente, historia, fila en la tabla), pero cada paso se hace una sola vez.

**Siguientes pasos:**

- Pasar este ADR a **Aceptado** cuando se apruebe.
- Escribir el **ADR-002** con los valores de los tokens de color de Osaki y comprobar su contraste.
- Añadir a `AGENTS.md` un resumen de los cinco principios con un enlace a este ADR.
