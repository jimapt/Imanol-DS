import type { TablerIcon } from '@tabler/icons-react'
import type { ButtonHTMLAttributes } from 'react'

/*
  Button (botón)
  --------------
  El botón que se pulsa para hacer una acción: "Guardar", "Pedir cita"…
  Los colores salen todavía de la paleta de Tailwind. Cuando decidamos los
  colores de Osaki (primary, danger…), solo habrá que cambiarlos aquí.
*/

type Variante = 'primary' | 'secondary' | 'ghost' | 'danger'
type Tamano = 'sm' | 'md' | 'lg'

// Hereda todo lo que acepta un <button> normal (onClick, disabled, type…)
// y añade lo nuestro.
export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Estilo del botón. Por defecto, "primary". */
  variant?: Variante
  /** Tamaño del botón. Por defecto, "md". */
  size?: Tamano
  /** Icono de Tabler opcional, por ejemplo IconPlus. */
  icon?: TablerIcon
  /** Dónde va el icono: a la izquierda o a la derecha del texto. */
  iconPosition?: 'left' | 'right'
  /** Si es true, el botón ocupa todo el ancho disponible. */
  fullWidth?: boolean
}

const estilosVariante: Record<Variante, string> = {
  primary: 'bg-teal-600 text-white hover:bg-teal-700 focus-visible:outline-teal-600',
  secondary:
    'bg-white text-gray-900 ring-1 ring-gray-300 ring-inset hover:bg-gray-50 focus-visible:outline-gray-400',
  ghost: 'bg-transparent text-teal-700 hover:bg-teal-50 focus-visible:outline-teal-600',
  danger: 'bg-red-600 text-white hover:bg-red-700 focus-visible:outline-red-600',
}

const estilosTamano: Record<Tamano, string> = {
  sm: 'h-8 px-3 text-sm gap-1.5',
  md: 'h-10 px-4 text-sm gap-2',
  lg: 'h-12 px-6 text-base gap-2',
}

const tamanoIcono: Record<Tamano, number> = { sm: 16, md: 18, lg: 20 }

export function Button({
  variant = 'primary',
  size = 'md',
  icon: Icono,
  iconPosition = 'left',
  fullWidth = false,
  type = 'button',
  className = '',
  children,
  ...resto
}: ButtonProps) {
  const icono = Icono ? <Icono size={tamanoIcono[size]} stroke={2} aria-hidden /> : null

  return (
    <button
      type={type}
      className={[
        'inline-flex items-center justify-center rounded-lg font-medium transition-colors',
        'focus-visible:outline-2 focus-visible:outline-offset-2',
        'disabled:cursor-not-allowed disabled:opacity-50',
        estilosVariante[variant],
        estilosTamano[size],
        fullWidth ? 'w-full' : '',
        className,
      ].join(' ')}
      {...resto}
    >
      {iconPosition === 'left' && icono}
      {children}
      {iconPosition === 'right' && icono}
    </button>
  )
}
