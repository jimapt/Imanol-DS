import { IconCalendarEvent, IconPill } from '@tabler/icons-react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Badge } from './Badge'
import { Button } from './Button'
import { Card } from './Card'

/*
  Historias de la Card.
  Cada "export const" es una historia: una forma concreta de ver el componente.
*/
const meta = {
  title: 'Componentes/Card',
  component: Card,
  args: {
    title: 'Revisión dental',
    description: 'Lunes 12 de enero, 10:30 · Clínica Sonrisa',
  },
  decorators: [(Story) => <div className="max-w-sm"><Story /></div>],
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

// Tarjeta con controles: cambia sus props desde el panel de abajo.
export const Playground: Story = {}

export const Variantes: Story = {
  decorators: [(Story) => <div className="max-w-3xl"><Story /></div>],
  render: (args) => (
    <div className="grid gap-4 sm:grid-cols-3">
      <Card {...args} variant="outlined" title="Outlined" description="Con borde" />
      <Card {...args} variant="elevated" title="Elevated" description="Con sombra" />
      <Card {...args} variant="filled" title="Filled" description="Con fondo gris" />
    </div>
  ),
}

export const Rellenos: Story = {
  name: 'Rellenos (padding)',
  render: (args) => (
    <div className="flex flex-col gap-4">
      <Card {...args} padding="sm" title="Relleno pequeño (sm)" />
      <Card {...args} padding="md" title="Relleno mediano (md)" />
      <Card {...args} padding="lg" title="Relleno grande (lg)" />
    </div>
  ),
}

export const Completa: Story = {
  name: 'Completa (icono, contenido y pie)',
  args: {
    icon: IconCalendarEvent,
    children: <Badge color="warning" size="sm">Pendiente de confirmar</Badge>,
    footer: (
      <>
        <Button size="sm">Confirmar</Button>
        <Button size="sm" variant="ghost">Cambiar fecha</Button>
      </>
    ),
  },
}

export const Receta: Story = {
  args: {
    variant: 'elevated',
    icon: IconPill,
    title: 'Ibuprofeno 600 mg',
    description: '1 comprimido cada 8 horas, durante 5 días',
    children: <Badge color="success" size="sm">Activa</Badge>,
  },
}
