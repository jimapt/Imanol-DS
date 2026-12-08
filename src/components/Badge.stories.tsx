import { IconAlertTriangle, IconCheck, IconClock, IconInfoCircle } from '@tabler/icons-react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Badge } from './Badge'

/*
  Historias del Badge.
  Cada "export const" es una historia: una forma concreta de ver el componente.
*/
const meta = {
  title: 'Componentes/Badge',
  component: Badge,
  args: { children: 'Confirmada' },
} satisfies Meta<typeof Badge>

export default meta
type Story = StoryObj<typeof meta>

// Etiqueta con controles: cambia sus props desde el panel de abajo.
export const Playground: Story = {}

export const Colores: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-2">
      <Badge {...args} color="neutral">Neutral</Badge>
      <Badge {...args} color="info">Info</Badge>
      <Badge {...args} color="success">Success</Badge>
      <Badge {...args} color="warning">Warning</Badge>
      <Badge {...args} color="danger">Danger</Badge>
    </div>
  ),
}

export const Tamanos: Story = {
  name: 'Tamaños',
  render: (args) => (
    <div className="flex flex-wrap items-center gap-2">
      <Badge {...args} size="sm">Pequeño (sm)</Badge>
      <Badge {...args} size="md">Mediano (md)</Badge>
    </div>
  ),
}

export const ConIcono: Story = {
  name: 'Con icono',
  render: (args) => (
    <div className="flex flex-wrap items-center gap-2">
      <Badge {...args} color="info" icon={IconInfoCircle}>Nuevo resultado</Badge>
      <Badge {...args} color="success" icon={IconCheck}>Confirmada</Badge>
      <Badge {...args} color="warning" icon={IconClock}>Pendiente</Badge>
      <Badge {...args} color="danger" icon={IconAlertTriangle}>Fuera de rango</Badge>
    </div>
  ),
}
