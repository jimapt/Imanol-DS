import { IconArrowRight, IconPencil, IconPlus, IconTrash, IconX } from '@tabler/icons-react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from './Button'

/*
  Historias del Button.
  Cada "export const" es una historia: una forma concreta de ver el componente.
*/
const meta = {
  title: 'Componentes/Button',
  component: Button,
  args: { children: 'Pedir cita' },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

// Botón con controles: cambia sus props desde el panel de abajo.
export const Playground: Story = {}

export const Variantes: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      <Button {...args} variant="primary">Primary</Button>
      <Button {...args} variant="secondary">Secondary</Button>
      <Button {...args} variant="ghost">Ghost</Button>
      <Button {...args} variant="danger">Danger</Button>
    </div>
  ),
}

export const Tamanos: Story = {
  name: 'Tamaños',
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      <Button {...args} size="sm">Pequeño (sm)</Button>
      <Button {...args} size="md">Mediano (md)</Button>
      <Button {...args} size="lg">Grande (lg)</Button>
    </div>
  ),
}

export const ConIcono: Story = {
  name: 'Con icono',
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      <Button {...args} icon={IconPlus}>Pedir cita</Button>
      <Button {...args} variant="ghost" icon={IconArrowRight} iconPosition="right">Ver más</Button>
      <Button {...args} variant="danger" icon={IconTrash}>Borrar</Button>
    </div>
  ),
}

// Solo icono: con icono y sin texto, el botón es un círculo.
// Lleva siempre aria-label para que los lectores de pantalla sepan qué hace.
export const SoloIcono: Story = {
  name: 'Solo icono',
  args: { children: undefined, icon: IconPlus, 'aria-label': 'Añadir' },
  render: (args) => (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <Button {...args} variant="primary" icon={IconPlus} aria-label="Añadir" />
        <Button {...args} variant="secondary" icon={IconPencil} aria-label="Editar" />
        <Button {...args} variant="ghost" icon={IconX} aria-label="Cerrar" />
        <Button {...args} variant="danger" icon={IconTrash} aria-label="Borrar" />
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Button {...args} size="sm" aria-label="Añadir (pequeño)" />
        <Button {...args} size="md" aria-label="Añadir (mediano)" />
        <Button {...args} size="lg" aria-label="Añadir (grande)" />
        <Button {...args} disabled aria-label="Añadir (desactivado)" />
      </div>
    </div>
  ),
}

export const Desactivado: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      <Button {...args} disabled variant="primary">Primary</Button>
      <Button {...args} disabled variant="secondary">Secondary</Button>
      <Button {...args} disabled variant="ghost">Ghost</Button>
      <Button {...args} disabled variant="danger">Danger</Button>
    </div>
  ),
}

export const AnchoCompleto: Story = {
  name: 'Ancho completo',
  args: { fullWidth: true },
}
