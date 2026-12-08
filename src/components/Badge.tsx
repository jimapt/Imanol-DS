import type { TablerIcon } from '@tabler/icons-react'
import type { HTMLAttributes } from 'react'

/*
  Badge (etiqueta)
  ----------------
  Una etiqueta pequeña para marcar un estado: "Confirmada", "Pendiente",
  "Fuera de rango"… El color ayuda a entenderlo de un vistazo, pero el
  texto siempre tiene que decirlo también (no todo el mundo ve los colores).
*/

type Color = 'neutral' | 'info' | 'success' | 'warning' | 'danger'
type Tamano = 'sm' | 'md'

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** Qué significa la etiqueta. Por defecto, "neutral" (gris). */
  color?: Color
  /** Tamaño de la etiqueta. Por defecto, "md". */
  size?: Tamano
  /** Icono de Tabler opcional delante del texto, por ejemplo IconCheck. */
  icon?: TablerIcon
}

const estilosColor: Record<Color, string> = {
  neutral: 'bg-gray-100 text-gray-700 ring-gray-200',
  info: 'bg-sky-50 text-sky-700 ring-sky-200',
  success: 'bg-green-50 text-green-700 ring-green-200',
  warning: 'bg-amber-50 text-amber-800 ring-amber-200',
  danger: 'bg-red-50 text-red-700 ring-red-200',
}

const estilosTamano: Record<Tamano, string> = {
  sm: 'px-2 py-0.5 text-xs gap-1',
  md: 'px-2.5 py-1 text-sm gap-1.5',
}

const tamanoIcono: Record<Tamano, number> = { sm: 12, md: 14 }

export function Badge({
  color = 'neutral',
  size = 'md',
  icon: Icono,
  className = '',
  children,
  ...resto
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full font-medium ring-1 ring-inset ${estilosColor[color]} ${estilosTamano[size]} ${className}`}
      {...resto}
    >
      {Icono && <Icono size={tamanoIcono[size]} stroke={2} aria-hidden />}
      {children}
    </span>
  )
}
