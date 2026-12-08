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
