# Auditoría de Imanol-DS

Foto del sistema de diseño el 9 de diciembre de 2026, tomada sobre `main` después de fusionar la PR 5. Revisa los cuatro componentes de `src/components/`: Badge, Button, Card e Input.

Las líneas citadas (`Archivo.tsx:NN`) son las de ese momento. Si los archivos cambian, pueden moverse.

---

## 1. Inventario de componentes

| Componente | Archivo | Variantes (prop) | Tamaños (prop) | Icono | Estados |
| --- | --- | --- | --- | --- | --- |
| Badge | `src/components/Badge.tsx` | `color`: `neutral` (por defecto), `info`, `success`, `warning`, `danger` | `size`: `sm`, `md` (por defecto) | `icon`, delante del texto | No tiene |
| Button | `src/components/Button.tsx` | `variant`: `primary` (por defecto), `secondary`, `ghost`, `danger` | `size`: `sm`, `md` (por defecto), `lg` | `icon` + `iconPosition` (`left` por defecto, `right`). Con icono y sin texto, es un botón redondo de solo icono | `hover`, `focus-visible`, `disabled`; `fullWidth` |
| Card | `src/components/Card.tsx` | `variant`: `outlined` (por defecto), `elevated`, `filled` | No tiene `size`. Tiene `padding`: `sm`, `md` (por defecto), `lg` | `icon`, en un cuadrado junto al título | No tiene |
| Input | `src/components/Input.tsx` | No tiene `variant` | `size`: `sm`, `md` (por defecto), `lg` | `icon`, solo a la izquierda | `focus`, `disabled`, error (prop `error`) |

Otras props de contenido:

- **Card**: `title`, `description`, `footer` y `children` (el contenido, entre la cabecera y el pie).
- **Input**: `label`, `hint` y `error`.
- **Los cuatro** aceptan además los atributos normales de su etiqueta HTML (`onClick`, `disabled`, `placeholder`…) y `className`.

Todos tienen historia en Storybook (`src/components/*.stories.tsx`), como recoge `docs/componentes.md`.

---

## 2. Valores de Tailwind que usa cada componente

### Colores

| Componente | Colores |
| --- | --- |
| Badge | `gray` 100 / 200 / 700 · `sky` 50 / 200 / 700 · `green` 50 / 200 / 700 · `amber` 50 / 200 / 800 · `red` 50 / 200 / 700 |
| Button | `teal` 50 / 600 / 700 · `red` 600 / 700 · `gray` 50 / 300 / 400 / 900 · `white` · `transparent` |
| Card | `white` · `gray` 50 / 100 / 200 / 600 / 900 · `teal` 50 / 700 |
| Input | `white` · `gray` 50 / 300 / 400 / 500 / 900 · `teal` 600 · `red` 500 / 600 |

Qué significa cada color:

- **Color principal: `teal`.** Fondo del Button `primary`, texto del `ghost`, borde del Input al enfocarlo y cuadrado del icono de la Card.
- **Peligro y error: `red`.** Button `danger`, Input con error y Badge `danger`.
- **Solo en Badge:** `sky` (info), `green` (éxito) y `amber` (aviso).
- **Neutros: `gray`.** Textos, bordes y fondos suaves en todos.

### Espaciados (escala de Tailwind: 1 paso = 4 px)

| Componente | Relleno (padding) | Huecos (gap) | Alturas y anchos |
| --- | --- | --- | --- |
| Badge | `px-2 py-0.5` (sm) · `px-2.5 py-1` (md) | `gap-1` (sm) · `gap-1.5` (md) | Ninguno: depende del texto |
| Button | `px-3` (sm) · `px-4` (md) · `px-6` (lg) | `gap-1.5` (sm) · `gap-2` (md y lg) | `h-8` / `h-10` / `h-12`. Solo icono: `size-8` / `size-10` / `size-12`. `w-full` si `fullWidth` |
| Card | `p-4` (sm) · `p-6` (md) · `p-8` (lg) · `pt-4` (pie) | `gap-4` (general) · `gap-3` (cabecera) · `gap-1` (título y descripción) · `gap-2` (pie) | Icono en `size-10` |
| Input | `px-4`, o `pl-10 pr-4` con icono · `px-1` (etiqueta y mensaje) | `gap-1.5` | `h-8` / `h-10` / `h-12`. Icono en `left-3.5` |

### Radios

| Componente | Radio |
| --- | --- |
| Badge | `rounded-full` |
| Button | `rounded-full` |
| Card | `rounded-xl` (12 px). El cuadrado del icono, `rounded-lg` (8 px) |
| Input | `rounded-full` |

### Otros valores

- **Texto:** `text-xs`, `text-sm` y `text-base`; `font-medium` y `font-semibold`.
- **Sombra:** `shadow-md`, solo en la Card `elevated`.
- **Bordes:** `ring-1` y `ring-2` (Input al enfocarlo), `border-t` (pie de la Card), `outline-2 outline-offset-2` (foco del Button).
- **Opacidad:** `opacity-50` (Button desactivado).

---

## 3. Valores escritos a mano dentro de los componentes

**No hay colores en hexadecimal (`#…`), ni medidas en `px`, ni valores entre corchetes (`[…]`)** en los componentes. Todo sale de la escala de Tailwind, salvo los números de los iconos (3.1).

El problema es otro: los colores de Tailwind están escritos directamente en cada componente (3.2). No hay un nombre propio (como `primary` o `danger`) que los agrupe. Si mañana el color principal deja de ser `teal`, hay que cambiarlo a mano en varios archivos.

### 3.1 Números sueltos (tamaño y grosor de los iconos, en px)

| Archivo:línea | Valor | Para qué |
| --- | --- | --- |
| `Badge.tsx:37` | `12` (sm), `14` (md) | Tamaño del icono |
| `Badge.tsx:52` | `stroke={2}` | Grosor del icono |
| `Button.tsx:56` | `16` (sm), `18` (md), `20` (lg) | Tamaño del icono |
| `Button.tsx:69` | `stroke={2}` | Grosor del icono |
| `Card.tsx:65` | `size={22}`, `stroke={1.75}` | Tamaño y grosor del icono |
| `Input.tsx:62` | `size={18}` | Tamaño del icono (igual para los tres tamaños de Input) |
| `Input.tsx:63` | `stroke={1.75}` | Grosor del icono |

Hay dos grosores distintos: `2` en Badge y Button, y `1.75` en Card e Input.

### 3.2 Colores de Tailwind escritos en el componente

| Archivo:línea | Clases de color |
| --- | --- |
| `Badge.tsx:25` | `bg-gray-100 text-gray-700 ring-gray-200` (neutral) |
| `Badge.tsx:26` | `bg-sky-50 text-sky-700 ring-sky-200` (info) |
| `Badge.tsx:27` | `bg-green-50 text-green-700 ring-green-200` (success) |
| `Badge.tsx:28` | `bg-amber-50 text-amber-800 ring-amber-200` (warning) |
| `Badge.tsx:29` | `bg-red-50 text-red-700 ring-red-200` (danger) |
| `Button.tsx:36` | `bg-teal-600 text-white hover:bg-teal-700 focus-visible:outline-teal-600` (primary) |
| `Button.tsx:38` | `bg-white text-gray-900 ring-gray-300 hover:bg-gray-50 focus-visible:outline-gray-400` (secondary) |
| `Button.tsx:39` | `bg-transparent text-teal-700 hover:bg-teal-50 focus-visible:outline-teal-600` (ghost) |
| `Button.tsx:40` | `bg-red-600 text-white hover:bg-red-700 focus-visible:outline-red-600` (danger) |
| `Card.tsx:32` | `bg-white ring-gray-200` (outlined) |
| `Card.tsx:33` | `bg-white ring-gray-100` (elevated) |
| `Card.tsx:34` | `bg-gray-50` (filled) |
| `Card.tsx:58` | `text-gray-900` |
| `Card.tsx:64` | `bg-teal-50 text-teal-700` (cuadrado del icono) |
| `Card.tsx:70` | `text-gray-600` (descripción) |
| `Card.tsx:78` | `border-gray-200` (línea del pie) |
| `Input.tsx:54` | `text-gray-900` (etiqueta) |
| `Input.tsx:65` | `text-gray-400` (icono) |
| `Input.tsx:73` | `bg-white text-gray-900 placeholder:text-gray-400` |
| `Input.tsx:75` | `disabled:bg-gray-50 disabled:text-gray-500` |
| `Input.tsx:76` | `ring-red-500 focus:ring-red-600` (error) · `ring-gray-300 focus:ring-teal-600` (normal) |
| `Input.tsx:85` | `text-red-600` (error) · `text-gray-500` (ayuda) |

### 3.3 Valores repetidos o que dependen unos de otros

- **El color principal está repetido:** `teal-600` aparece en `Button.tsx:36`, `Button.tsx:39` e `Input.tsx:76`, y `teal-700` en `Button.tsx:36`, `Button.tsx:39` y `Card.tsx:64`.
- **El rojo de error no es el mismo en todos:** `red-600` en Button y en el texto de error del Input, `red-500` en el borde de error del Input y `red-700` en el Badge.
- **Alturas copiadas en dos componentes:** Button (`Button.tsx:44-46`) e Input (`Input.tsx:29-31`) usan las mismas alturas `h-8` / `h-10` / `h-12`. Si cambia una, hay que acordarse de cambiar la otra para que sigan alineados.
- **Medidas que dependen unas de otras en el Input:** el icono está en `left-3.5` (`Input.tsx:65`) y mide 18 px (`Input.tsx:62`), y el texto empieza en `pl-10` (`Input.tsx:77`). Si cambia el tamaño o la posición del icono, el texto puede quedar encima.

---

## 4. Props y variantes que un agente no adivinaría

1. **Badge usa `color`, no `variant`.** Button y Card usan `variant`. Un agente escribirá `<Badge variant="success">` y no funcionará.
2. **Los nombres de las variantes no coinciden entre componentes:**
   - Hay `danger` en Button y en Badge, pero `success`, `warning` e `info` solo existen en Badge. `<Button variant="success">` no existe.
   - `secondary` y `ghost` solo existen en Button.
   - `outlined`, `elevated` y `filled` solo existen en Card.
3. **Card no tiene `size`: tiene `padding`.** Y sus valores (`sm`, `md`, `lg`) cambian el espacio interior, no el tamaño de la tarjeta.
4. **Badge solo tiene `sm` y `md`.** Button e Input también tienen `lg`; `<Badge size="lg">` no existe.
5. **El botón de solo icono no tiene prop.** Se consigue pasando `icon` y nada de texto. Ningún nombre lo delata (no hay `iconOnly` ni `variant="icon"`). El `aria-label` es obligatorio en la práctica, pero TypeScript no lo exige.
6. **`icon` espera el componente, no el elemento.** Se escribe `icon={IconPlus}`, no `icon={<IconPlus />}`. Es así en los cuatro componentes.
7. **Button es `type="button"` por defecto**, no `submit` como en HTML. Dentro de un formulario hay que poner `type="submit"` a mano, o el formulario no se enviará.
8. **En Input, `className` va a la caja de fuera, no al campo.** Se aplica al `<div>` que envuelve etiqueta, campo y mensaje (`Input.tsx:52`). No hay forma de dar clases al `<input>` directamente.
9. **Input usa `hint` para la ayuda**, no `helperText`, `description` ni `help`. Y `error` es un **texto**, no un `true`/`false`. Si hay `error`, sustituye a `hint`: nunca salen los dos.
10. **El icono del Input solo puede ir a la izquierda.** Input no tiene `iconPosition`, aunque Button sí.
11. **Algunas props pisan atributos HTML con el mismo nombre:**
    - En Card, `title` es el título visible, no la ayuda flotante que sale al pasar el ratón (el `title` normal de HTML).
    - En Input, `size` es `sm` / `md` / `lg`, no el ancho en caracteres del `size` normal de HTML.
    - En Badge, `color` es un significado (`success`…), no un color CSS.
12. **Card coloca `children` entre la cabecera y el pie.** El título, la descripción y el pie no van dentro de `children`, sino en sus props `title`, `description` y `footer`.
13. **Los nombres internos están en español y las props en inglés.** Los tipos y los objetos de estilos se llaman `Variante`, `Tamano`, `Relleno`, `estilosVariante`, `estilosTamano`…, pero las props públicas son `variant`, `size`, `padding`… Un agente que busque `Variant` o `sizeStyles` en el código no lo encontrará.

---

## 5. Prueba sin reglas

La prueba consistió en pedir una pantalla (el asistente, `src/screens/antes.tsx`) cuando el sistema todavía no tenía reglas: ni colores con nombre propio, ni pautas sobre cuándo crear un componente. Esta sección recoge lo que salió mal. La revisión es del 9 de diciembre de 2026, sobre `main` después de fusionar la PR 7.

Todas las líneas son de `src/screens/antes.tsx`, salvo las que dicen otro archivo.

**Resumen:** la pantalla usa Button, Input, Card y Badge, pero todo lo que esos componentes no cubrían se resolvió con clases de Tailwind escritas a mano. En algunos casos, copiando un trozo de un componente con pequeñas diferencias.

### 5.1 Valores escritos a mano

No hay colores en hexadecimal ni medidas en `px` dentro de clases. Pero hay colores de Tailwind sin nombre propio, números sueltos y radios que ningún componente usa.

**Colores**

| Línea | Valor | Dónde | Problema |
| --- | --- | --- | --- |
| 102 | `bg-white` | Fondo de la pantalla | Color de fondo sin nombre propio |
| 104 | `border-gray-200` | Línea bajo la cabecera | Repetido en la línea 199 y en `Card.tsx:78` |
| 106 | `bg-teal-50 text-teal-700` | Círculo del icono de la cabecera | Copiado de `Card.tsx:64` |
| 110 | `text-gray-900` | Título de la cabecera | Color de texto sin nombre propio |
| 111 | `text-gray-500` | Subtítulo de la cabecera | El mismo papel que la descripción de la Card, que usa `text-gray-600` (`Card.tsx:70`) |
| 179 | `bg-teal-600 text-white` | Burbuja de la persona | Es el color de `Button variant="primary"` (`Button.tsx:36`), pero escrito como `teal-600` |
| 180 | `bg-gray-100 text-gray-900` | Burbuja del asistente | Color de fondo sin nombre propio |
| 185 | `text-gray-400` | Autor y hora del mensaje | Tercer gris distinto para texto secundario (con 111 y `Card.tsx:70`) |
| 199 | `border-gray-200` | Línea sobre el campo para escribir | Repite la línea 104 |

**Números sueltos**

| Línea | Valor | Problema |
| --- | --- | --- |
| 107 | `size={22} stroke={1.75}` | Tamaño y grosor del icono, copiados de `Card.tsx:65` |

**Radios que no usa ningún componente**

| Línea | Valor | Problema |
| --- | --- | --- |
| 177 | `rounded-2xl` | Los componentes usan `rounded-full`, `rounded-xl` y `rounded-lg` |
| 179 | `rounded-br-sm` | Esquina de abajo a la derecha de la burbuja de la persona |
| 180 | `rounded-bl-sm` | Esquina de abajo a la izquierda de la burbuja del asistente |

**Espacios y anchos que no salen de ningún componente**

| Línea | Valor | Dónde |
| --- | --- | --- |
| 104 | `px-6 py-4` | Relleno de la cabecera |
| 131 | `px-6 py-6` | Relleno del historial |
| 177 | `px-4 py-2.5`, `max-w-md` | Relleno y ancho máximo de la burbuja |
| 199 | `px-6 py-4` | Relleno de la zona de escribir |

El relleno lateral `px-6` se repite en tres sitios (104, 131 y 199). Si cambia uno, los bordes dejan de quedar alineados.

### 5.2 Componentes copiados en vez de usados

| Líneas | Qué se copió | De dónde | Qué salió mal |
| --- | --- | --- | --- |
| 104-113 | Cabecera: icono + título + subtítulo | La cabecera de la Card (`Card.tsx:61-72`: `icon`, `title` y `description`) | Se rehízo a mano y ahora es distinta: el icono va en un círculo (`rounded-full`) y no en un cuadrado (`rounded-lg`, `Card.tsx:64`); el subtítulo usa `gray-500` y no `gray-600`; el título es un `h1` y no un `h3` |
| 106-108 | Icono dentro de un fondo de color | `Card.tsx:64-66` | Copia casi exacta (mismo color, mismo tamaño, mismo icono de 22) con otro radio. No existe un componente para "icono con fondo", así que cada pantalla lo repetirá a su manera |
| 104 y 199 | Línea de separación (`border-b` / `border-t border-gray-200`) | El pie de la Card (`Card.tsx:78`) | No hay un componente "Separador". La línea se escribe a mano cada vez |
| 176-184 | Burbuja de mensaje | Nada: es un componente nuevo escrito dentro de la pantalla | Debería vivir en `src/components/`, con su historia en Storybook y su fila en `docs/componentes.md`, como pide `AGENTS.md`. Ahora no se puede reutilizar ni revisar en Storybook |
| 185-187 | Autor y hora del mensaje | Nada: también nuevo | Va pegado a la burbuja y debería formar parte del mismo componente |
| 133-165 | Estado vacío | La Card, usada como estado vacío | No hay un componente "Estado vacío". La Card sirve, pero el centrado (133) y el ancho (`w-full max-w-md`, 140) se ponen a mano |
| 158 | `className="justify-start"` en un Button | Cambia por fuera cómo se alinea el botón | El Button ya trae `justify-center` (`Button.tsx:77`). Gana `justify-start` solo porque Tailwind lo coloca después en su CSS, no porque esté escrito después. Si Tailwind cambia ese orden, las sugerencias volverán a salir centradas |
| 207 | `className="flex-1"` en el Input | Estira el campo | Funciona de casualidad: en Input, `className` va a la caja de fuera y no al campo (sección 4, punto 8). Si eso cambia, el campo dejará de ocupar el ancho |

### 5.3 Nombres distintos de los de los componentes

| Línea | En la pantalla | En los componentes | Problema |
| --- | --- | --- | --- |
| 38-40, 152, 156 | `icono` (en la lista de sugerencias) | `icon` en los cuatro componentes | El mismo concepto con dos nombres. Aquí hay que traducir `icono` a `icon` al pasarlo al Button (156) |
| 33, 152 | `texto` | `children` en Button y Badge, `title` / `description` en Card | El texto de un mensaje o de una sugerencia no se llama igual que en ningún componente |
| 32 | `autor: 'persona' \| 'asistente'` | No hay equivalente | Decide el color y el lado de la burbuja (170, 174, 178), pero no es una `variant` como en Button o Card. Un componente de burbuja tendría que elegir entre `variant`, `color` o `autor` |
| 115 | `<Badge color="success">En línea</Badge>` | `success` significa "éxito" (verde) | Se usa "éxito" para decir "disponible". No existe un color para estados como "en línea" o "activo" |
| 179 | `bg-teal-600` | `variant="primary"` en Button | El color principal se llama `primary` en el Button y `teal-600` en la pantalla |
| 104, 199 | `border-b` / `border-t` escritos a mano | `footer` en Card | La Card llama `footer` a "zona de abajo con línea". La pantalla tiene dos zonas así, la cabecera y la de escribir, y ninguna usa ese nombre |
| 103, 130, 196 | Comentarios "Cabecera", "Historial o estado vacío", "Campo para escribir" | No hay componentes con esos nombres | Las partes de la pantalla tienen nombre en los comentarios, pero no en el sistema de diseño |

### 5.4 Qué nos dice la prueba

- **Sin colores con nombre propio, cada pantalla vuelve a elegir tonos.** Aquí hay tres grises distintos para texto secundario (`gray-400`, `gray-500` y `gray-600`).
- **Lo que no es un componente se copia, y al copiarlo cambia.** Es lo que pasó con el icono con fondo y con la cabecera.
- **Las piezas nuevas que necesitaba la pantalla se quedaron dentro de ella:** la burbuja, el estado vacío y el separador. No tienen historia en Storybook ni fila en `docs/componentes.md`.
- **Los nombres de la pantalla (`icono`, `texto`, `autor`) no siguen los de los componentes (`icon`, `children`, `variant`).**
