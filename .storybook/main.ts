import type { StorybookConfig } from '@storybook/react-vite'

/*
  Configuración principal de Storybook.
  - stories: dónde buscar las historias (archivos .stories.tsx) y las páginas .mdx.
  - addons: extras. addon-docs crea la pestaña de documentación de cada componente.
  - framework: usamos React con Vite, igual que la app, así que Tailwind funciona igual.
*/
const config: StorybookConfig = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(ts|tsx)'],
  addons: ['@storybook/addon-docs'],
  framework: '@storybook/react-vite',
  core: {
    // No enviar datos de uso anónimos a Storybook.
    disableTelemetry: true,
  },
}

export default config
