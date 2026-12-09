# ADR-001 · Alcance y principios

- **Creado por:** Imanol
- **Fecha:** 9 de diciembre de 2026

## Estado

Aceptado (9 de diciembre de 2026).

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

Cada principio dice cómo se comprueba, para que una persona o un agente pueda saber si se cumple sin tener que interpretarlo. Hay dos formas de comprobarlo:
- **revisando el código**, buscando en los archivos;
- **mirándolo en Storybook**, abriendo las historias.

**1. Todo valor visual sale de un token.**
En los componentes (`src/components/`) y en las pantallas (`src/screens/`):
- Los colores se escriben solo con los tokens del sistema (`bg-primary`, `text-muted`…). No se usan colores de la paleta de Tailwind (`teal-600`, `gray-500`…) ni colores en hexadecimal (`#0d9488`).
- Los espacios, radios, tamaños de texto y sombras se escriben solo con las clases de la escala de Tailwind (`p-4`, `rounded-lg`, `text-sm`, `shadow-md`…). No se usan valores entre corchetes (`p-[13px]`) ni medidas escritas a mano (`16px`).
- El tamaño y el grosor de los iconos salen de un token compartido. No se escriben números en `size={…}` ni en `stroke={…}`.

*Cómo se comprueba (código):* buscar en `src/components/` y `src/screens/` lo siguiente. No debe salir ninguno:
- nombres de la paleta de Tailwind seguidos de un número (`-teal-600`, `-gray-500`, `-red-700`…);
- `#` seguido de un color en hexadecimal;
- un número pegado a `px` (`16px`);
- clases con corchetes (`-[`);
- `size={` o `stroke={` seguidos de un número.

**2. Las pantallas solo colocan componentes; nada se copia.**
Si una pantalla necesita una pieza visual que no existe (una burbuja, un estado vacío, un separador), primero se crea en `src/components/` y después se usa.
- En `src/screens/`, las clases de las etiquetas propias (`div`, `ol`, `form`…) solo pueden ser de **colocación**: `flex`, `grid`, `flex-col`, `items-*`, `justify-*`, `gap-*`, `flex-1`, `shrink-0`, `w-full`, `h-full`, `min-h-0`, `max-w-*`, `mx-auto`, `overflow-*` y los espacios `p-*` y `m-*`.
- A un componente del sistema solo se le pueden pasar en `className` estas clases de colocación: `flex-1`, `w-full`, `max-w-*`, `self-*` y `m-*`.

*Cómo se comprueba (código):* revisar cada `className` de `src/screens/`. Todas sus clases tienen que estar en esas dos listas. Ninguna puede ser de color, borde, radio, sombra, tamaño de texto ni alineación interna de un componente.

**3. Todos los componentes hablan el mismo idioma.**
- **Las props van en inglés y se llaman igual en todos:** el estilo es siempre `variant`, el tamaño es siempre `size`, y el icono es siempre `icon` (el componente de Tabler, no el elemento).
- **Todo componente con tamaños acepta los tres:** `sm`, `md` y `lg`.
- **Los valores de `variant` solo pueden ser de esta lista cerrada:**
  - los que expresan significado: `primary`, `danger`, `success`, `warning`, `info` y `neutral`;
  - los que expresan forma: `secondary`, `ghost`, `outlined`, `elevated` y `filled`.

  Para añadir un valor nuevo, primero hay que añadirlo a esta lista con un cambio en este ADR.
- **Las explicaciones, los comentarios y la documentación van en español.**

*Cómo se comprueba (código):* revisar las `interface …Props` de `src/components/`:
- no hay ninguna prop que elija el estilo con otro nombre que `variant` (por ejemplo, `color`);
- no hay ninguna prop con nombre en español (por ejemplo, `icono`);
- todo `size` acepta `sm`, `md` y `lg`;
- todos los valores de `variant` están en la lista cerrada;
- los comentarios están en español.

**4. Todo cumple estos cinco criterios de WCAG 2.2 nivel AA.**
El objetivo es que todo Osaki cumpla WCAG 2.2 nivel AA. Estos cinco criterios son los que se comprueban en cada componente:

1. **Contraste:** el texto tiene un contraste mínimo de 4,5:1 con su fondo, y los bordes e iconos necesarios para entender o manejar algo, de 3:1.
2. **Teclado:** cada elemento que se puede pulsar o rellenar se alcanza con Tab y se activa con Enter o Espacio.
3. **Foco visible:** al llegar con Tab, el elemento muestra un contorno que se ve.
4. **No solo color:** cada estado (error, peligro, éxito, aviso, desactivado…) se dice también con texto o con un icono, no solo con el color.
5. **Nombre accesible y tamaño:** todo control sin texto visible tiene `aria-label`, y TypeScript da error si falta. Además, toda zona que se puede pulsar mide al menos 24 × 24 px.

*Cómo se comprueba:*
- **Código:**
  - calcular el contraste de cada pareja de tokens de texto y fondo, que tiene que estar apuntado en el ADR de colores;
  - comprobar que un botón de solo icono sin `aria-label` no compila;
  - comprobar que ningún elemento que se puede pulsar es más pequeño que `size-6` (24 px).
- **Storybook:** abrir cada historia y recorrerla solo con el teclado (Tab, Enter, Espacio). Cada elemento se alcanza, se activa y muestra el foco. Cada estado se entiende sin mirar el color.

**5. Cada componente está documentado, en una sola fuente.**
Todo componente de `src/components/` llega en la misma PR con:
- su historia de Storybook (`Componente.stories.tsx`), que enseña cada valor de `variant`, cada `size` y cada estado (con icono, con error, desactivado…);
- su fila en `docs/componentes.md`, con ✅ en la columna Storybook.

La tabla de `docs/componentes.md` no se copia en ningún otro sitio: Storybook la lee de ahí.

*Cómo se comprueba:*
- **Código:**
  - cada `src/components/X.tsx` tiene su `src/components/X.stories.tsx` y su fila en `docs/componentes.md`;
  - `src/stories/Status.mdx` importa `docs/componentes.md` y no tiene ninguna tabla escrita dentro.
- **Storybook:** en la página Docs de cada componente aparecen todos los valores de `variant` y `size` y todos sus estados. En la página Status se ve la tabla.

### Cómo se comprobará cada principio

| # | Principio | Cómo se comprobará | Revisando el código | Mirándolo en Storybook |
| --- | --- | --- | :---: | :---: |
| 1 | Todo valor visual sale de un token | Buscar en `src/components/` y `src/screens/` colores de la paleta de Tailwind, hexadecimales, medidas en `px`, clases con `[` y números en `size={…}` o `stroke={…}` de los iconos. No debe salir ninguno | ✅ | |
| 2 | Las pantallas solo colocan componentes; nada se copia | Revisar los `className` de `src/screens/`: solo puede haber clases de las dos listas de colocación | ✅ | |
| 3 | Todos los componentes hablan el mismo idioma | Revisar las `interface …Props`: solo `variant`, `size` (`sm`/`md`/`lg`) e `icon`; valores de `variant` de la lista cerrada; nada en español en las props; comentarios en español | ✅ | |
| 4 | Cinco criterios de WCAG 2.2 AA | **Código:** contraste de cada pareja de tokens, `aria-label` obligatorio para TypeScript y zonas pulsables de al menos 24 px. **Storybook:** recorrer cada historia con el teclado, ver el foco y entender cada estado sin mirar el color | ✅ | ✅ |
| 5 | Cada componente está documentado, en una sola fuente | **Código:** cada componente tiene su `.stories.tsx` y su fila en `docs/componentes.md`, y `Status.mdx` lee la tabla sin copiarla. **Storybook:** la página Docs enseña todas las variantes, tamaños y estados, y Status enseña la tabla | ✅ | ✅ |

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

- Escribir el **ADR-002** con los valores de los tokens de color de Osaki y comprobar su contraste.
- Añadir a `AGENTS.md` un resumen de los cinco principios con un enlace a este ADR.
