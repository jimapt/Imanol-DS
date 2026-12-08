import type { TablerIcon } from '@tabler/icons-react'
import type { HTMLAttributes, ReactNode } from 'react'

/*
  Card (tarjeta)
  --------------
  Una caja que agrupa información relacionada: una cita, una receta,
  un resultado de análisis… Puede llevar icono, título, descripción,
  contenido libre y un pie con acciones (por ejemplo, botones).
*/

type Variante = 'outlined' | 'elevated' | 'filled'
type Relleno = 'sm' | 'md' | 'lg'

// Hereda lo que acepta un <div> normal, menos "title", que aquí es el título visible.
export interface CardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Estilo de la tarjeta. Por defecto, "outlined" (con borde). */
  variant?: Variante
  /** Espacio interior de la tarjeta. Por defecto, "md". */
  padding?: Relleno
  /** Icono de Tabler opcional junto al título, por ejemplo IconCalendarEvent. */
  icon?: TablerIcon
  /** Título de la tarjeta. */
  title?: ReactNode
  /** Texto corto debajo del título. */
  description?: ReactNode
  /** Zona de abajo, separada por una línea. Ideal para botones. */
  footer?: ReactNode
}

const estilosVariante: Record<Variante, string> = {
  outlined: 'bg-white ring-1 ring-gray-200',
  elevated: 'bg-white shadow-md ring-1 ring-gray-100',
  filled: 'bg-gray-50',
}

const estilosRelleno: Record<Relleno, string> = {
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
}

export function Card({
  variant = 'outlined',
  padding = 'md',
  icon: Icono,
  title,
  description,
  footer,
  className = '',
  children,
  ...resto
}: CardProps) {
  const tieneCabecera = Icono || title || description

  return (
    <div
      className={`flex flex-col gap-4 rounded-xl text-gray-900 ${estilosVariante[variant]} ${estilosRelleno[padding]} ${className}`}
      {...resto}
    >
      {tieneCabecera && (
        <div className="flex items-start gap-3">
          {Icono && (
            <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
              <Icono size={22} stroke={1.75} aria-hidden />
            </span>
          )}
          <div className="flex flex-col gap-1">
            {title && <h3 className="text-base font-semibold">{title}</h3>}
            {description && <p className="text-sm text-gray-600">{description}</p>}
          </div>
        </div>
      )}

      {children}

      {footer && (
        <div className="flex flex-wrap items-center gap-2 border-t border-gray-200 pt-4">
          {footer}
        </div>
      )}
    </div>
  )
}
