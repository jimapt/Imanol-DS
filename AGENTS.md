# AGENTS.md

Manual para cualquier agente de IA que trabaje en este repositorio. Léelo entero antes de empezar cada tarea.

## Qué es

**Imanol-DS** es el sistema de diseño de **Osaki**, una app de salud. En Osaki cada persona tiene su portal, donde ve sus recetas y su medicación, sus análisis y chequeos del año y sus citas (por ejemplo, con el dentista). También puede grabar sus consultas y tomar notas, hablar con un agente de IA sobre cómo se siente y ponerse objetivos de revisiones al año (vista, dientes, medicina general), con un panel de datos y métricas para seguirlo todo.

Imanol-DS reúne las piezas con las que se construyen esas pantallas: fundamentos (colores, tipografía, espacios…) y componentes reutilizables.

## Tecnología

- **React con TypeScript**, usando **Vite** para arrancar y empaquetar el proyecto.
- **Tailwind** para los estilos.
- **Tabler Icons** para los iconos.
- **Storybook** para ver y documentar los componentes. Se arranca con `npm run storybook` y siempre está en el puerto 6006 (`http://localhost:6006`).
- **Ninguna librería de componentes**: los componentes los creamos desde cero. No añadas librerías como MUI, Chakra, shadcn/ui, Radix o similares.

## Cómo trabajamos

- **En español**: mensajes, explicaciones, commits y descripciones de PR.
- **Siempre en una rama con PR**: nunca subas cambios directamente a `main`. Crea una rama, haz los cambios y abre una pull request.
- **Explica los cambios sin jerga**: qué has cambiado y por qué, con palabras sencillas que entienda alguien que está aprendiendo.
- **Si cambias `package.json`, actualiza `package-lock.json` en la misma PR**.

## Cuando crees o cambies un componente

Cada componente vive en `src/components/` y siempre va acompañado de dos cosas, en la misma PR:

1. **Su historia de Storybook**: un archivo `NombreDelComponente.stories.tsx` al lado del componente, con `title: 'Componentes/NombreDelComponente'`, una historia `Playground` y una historia por cada variante y estado (tamaños, con icono, con error, desactivado…). Usa como modelo las historias que ya existen.
2. **Su fila en `docs/componentes.md`**: la tabla de estado de los componentes, con ✅ en la columna Storybook cuando tenga historia. Mantén la tabla en orden alfabético.

`docs/componentes.md` es la fuente única del estado de los componentes: no copies su contenido en ningún otro sitio. La página Status de Storybook (`src/stories/Status.mdx`) ya la lee y la pinta sola.

## Pantallas

Cada pantalla vive en `src/screens/`, en su propio archivo (por ejemplo `src/screens/antes.tsx`):

- Exporta por defecto el componente de la pantalla y, si quieres, `export const titulo = '…'` con el nombre que sale en el menú.
- Se construye con los componentes de `src/components/`.
- `App.tsx` es el índice: encuentra solas las pantallas de `src/screens/` y les da una dirección con el nombre del archivo (`src/screens/antes.tsx` → `#/antes`). No hay que apuntarlas en ningún otro sitio.
