import type { Preview } from '@storybook/react-vite'

// Cargamos los mismos estilos que la app (Tailwind), para que los
// componentes se vean en Storybook exactamente igual que en Osaki.
import '../src/index.css'

const preview: Preview = {
  parameters: {
    layout: 'padded',
  },
  // Crea la pestaña "Docs" de cada componente a partir de sus props.
  tags: ['autodocs'],
}

export default preview
