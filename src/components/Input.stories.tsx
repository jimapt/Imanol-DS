import { IconSearch } from '@tabler/icons-react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Input } from './Input'

/*
  Historias del Input.
  Cada "export const" es una historia: una forma concreta de ver el componente.
*/
const meta = {
  title: 'Componentes/Input',
  component: Input,
  args: { label: 'Nombre', placeholder: 'Escribe tu nombre' },
  decorators: [(Story) => <div className="max-w-sm"><Story /></div>],
} satisfies Meta<typeof Input>

export default meta
type Story = StoryObj<typeof meta>

// Campo con controles: cambia sus props desde el panel de abajo.
export const Playground: Story = {}

export const ConAyuda: Story = {
  name: 'Con ayuda',
  args: { hint: 'Como aparece en tu DNI' },
}

export const ConIcono: Story = {
  name: 'Con icono',
  args: { label: 'Buscar', placeholder: 'Medicamento…', icon: IconSearch },
}

export const ConError: Story = {
  name: 'Con error',
  args: { label: 'Correo', defaultValue: 'hola@', error: 'Revisa el correo: falta el final' },
}

export const Desactivado: Story = {
  args: { disabled: true, placeholder: 'No se puede editar' },
}

// Todos los estados juntos, para compararlos de un vistazo.
export const Estados: Story = {
  render: (args) => (
    <div className="flex flex-col gap-4">
      <Input {...args} label="Normal" />
      <Input {...args} label="Con ayuda" hint="Como aparece en tu DNI" />
      <Input {...args} label="Con icono" icon={IconSearch} placeholder="Medicamento…" />
      <Input {...args} label="Con error" defaultValue="hola@" error="Revisa el correo: falta el final" />
      <Input {...args} label="Desactivado" disabled placeholder="No se puede editar" />
    </div>
  ),
}

export const Tamanos: Story = {
  name: 'Tamaños',
  render: (args) => (
    <div className="flex flex-col gap-4">
      <Input {...args} size="sm" label="Pequeño (sm)" />
      <Input {...args} size="md" label="Mediano (md)" />
      <Input {...args} size="lg" label="Grande (lg)" />
    </div>
  ),
}
