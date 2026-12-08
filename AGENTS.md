# AGENTS.md

Manual para cualquier agente de IA que trabaje en este repositorio. Léelo entero antes de empezar cada tarea.

## Qué es

**Imanol-DS** es el sistema de diseño de **Osaki**, una app de salud. En Osaki cada persona tiene su portal, donde ve sus recetas y su medicación, sus análisis y chequeos del año y sus citas (por ejemplo, con el dentista). También puede grabar sus consultas y tomar notas, hablar con un agente de IA sobre cómo se siente y ponerse objetivos de revisiones al año (vista, dientes, medicina general), con un panel de datos y métricas para seguirlo todo.

Imanol-DS reúne las piezas con las que se construyen esas pantallas: fundamentos (colores, tipografía, espacios…) y componentes reutilizables.

## Tecnología

- **React con TypeScript**, usando **Vite** para arrancar y empaquetar el proyecto.
- **Tailwind** para los estilos.
- **Tabler Icons** para los iconos.
- **Ninguna librería de componentes**: los componentes los creamos desde cero. No añadas librerías como MUI, Chakra, shadcn/ui, Radix o similares.

## Cómo trabajamos

- **En español**: mensajes, explicaciones, commits y descripciones de PR.
- **Siempre en una rama con PR**: nunca subas cambios directamente a `main`. Crea una rama, haz los cambios y abre una pull request.
- **Explica los cambios sin jerga**: qué has cambiado y por qué, con palabras sencillas que entienda alguien que está aprendiendo.
- **Si cambias `package.json`, actualiza `package-lock.json` en la misma PR**.
