# Imanol-DS

**Imanol-DS** es el sistema de diseño de **Osaki**, una app de salud.

Un sistema de diseño es la caja de piezas con la que se construye una app: colores, tipografías, espacios, iconos, botones, tarjetas, formularios… Todo definido una sola vez y reutilizado en todas las pantallas, para que la app se vea y se comporte igual en todas partes.

---

## Qué es Osaki

Osaki es una app de salud en la que cada persona tiene su propio portal. Desde ahí puede:

- **Ver sus recetas y su medicación**: qué tiene que tomar, cuánto y cuándo.
- **Consultar sus análisis y chequeos** del año.
- **Gestionar sus citas**, por ejemplo con el dentista.
- **Grabar sus consultas y tomar notas**, para no olvidar lo que le dijo el profesional.
- **Hablar con un agente de IA** sobre cómo se siente.
- **Ponerse objetivos de revisiones al año** (vista, dientes, medicina general).
- **Seguirlo todo en un panel** con datos y métricas.

## Qué es Imanol-DS

Imanol-DS reúne todo lo necesario para construir las pantallas de Osaki:

- **Fundamentos (tokens)**: los valores básicos de diseño, como colores, tipografía, espacios, bordes y sombras.
- **Componentes**: las piezas reutilizables, como botones, campos de formulario, tarjetas, avisos o gráficos.
- **Documentación**: un catálogo visual (Storybook) donde se ve cada pieza, sus variantes y cómo usarla.

Además, es un sistema de diseño **agéntico**: está pensado para que tanto las personas como los agentes de IA puedan entenderlo y usarlo para crear pantallas de forma coherente.

## Para quién es

- **Diseñadoras y diseñadores** que crean las pantallas de Osaki.
- **Personas que programan** la app y necesitan piezas listas para usar.
- **Agentes de IA** que generan o revisan interfaces siguiendo las reglas del sistema.
- **Quien esté aprendiendo** a crear un sistema de diseño agéntico: este proyecto nace dentro de un curso.

## Qué vamos a construir

1. **Fundamentos**: paleta de colores, tipografía, espacios, radios, sombras e iconos.
2. **Componentes básicos**: botón, campo de texto, selector, casilla, etiqueta, aviso, tarjeta.
3. **Componentes de Osaki**:
   - Tarjeta de medicación y receta.
   - Resultado de análisis o chequeo.
   - Cita (fecha, hora, profesional, lugar).
   - Grabadora de consulta y bloc de notas.
   - Conversación con el agente de IA.
   - Objetivo de revisión anual con su progreso.
   - Gráficos y métricas para el panel.
4. **Documentación en Storybook** de cada pieza.
5. **Reglas para agentes de IA**: instrucciones claras para que un agente sepa qué pieza usar y cómo.

## Tecnología

- [React](https://react.dev/): para crear los componentes.
- [Vite](https://vite.dev/): para arrancar y empaquetar el proyecto.
- [Storybook](https://storybook.js.org/): para ver y documentar los componentes.

## Estado actual

🟡 **Empezando.** Este README es el primer archivo del repositorio: todavía no hay código subido. Los siguientes pasos son subir la base del proyecto (React + Vite + Storybook) y definir los primeros fundamentos.

| Parte | Estado |
| --- | --- |
| README | ✅ Hecho |
| Base del proyecto (React + Vite + Storybook) | ⏳ Pendiente de subir |
| Fundamentos (tokens) | ⏳ Pendiente |
| Componentes básicos | ⏳ Pendiente |
| Componentes de Osaki | ⏳ Pendiente |
| Reglas para agentes de IA | ⏳ Pendiente |
