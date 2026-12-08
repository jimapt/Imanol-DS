import type { TablerIcon } from '@tabler/icons-react'
import { useId, type InputHTMLAttributes } from 'react'

/*
  Input (campo de texto)
  ----------------------
  La caja donde la persona escribe: su nombre, una búsqueda, una nota…
  Lleva su etiqueta encima y, debajo, una ayuda o un mensaje de error.
*/

type Tamano = 'sm' | 'md' | 'lg'

// Hereda todo lo que acepta un <input> normal (value, onChange, placeholder,
// type…), menos "size", que aquí significa otra cosa.
export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Texto que aparece encima del campo, por ejemplo "Nombre". */
  label?: string
  /** Texto de ayuda debajo del campo, por ejemplo "Como aparece en tu DNI". */
  hint?: string
  /** Mensaje de error. Si lo hay, el campo se pone en rojo y sustituye a la ayuda. */
  error?: string
  /** Icono de Tabler opcional dentro del campo, a la izquierda (por ejemplo IconSearch). */
  icon?: TablerIcon
  /** Tamaño del campo. Por defecto, "md". */
  size?: Tamano
}

const estilosTamano: Record<Tamano, string> = {
  sm: 'h-8 text-sm',
  md: 'h-10 text-sm',
  lg: 'h-12 text-base',
}

export function Input({
  label,
  hint,
  error,
  icon: Icono,
  size = 'md',
  id,
  className = '',
  ...resto
}: InputProps) {
  // Cada campo necesita un identificador único para unir la etiqueta con la caja.
  // Si no nos dan uno, React nos lo inventa.
  const idAutomatico = useId()
  const idCampo = id ?? idAutomatico
  const idMensaje = `${idCampo}-mensaje`
  const mensaje = error ?? hint

  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label htmlFor={idCampo} className="px-1 text-sm font-medium text-gray-900">
          {label}
        </label>
      )}

      <div className="relative">
        {Icono && (
          <Icono
            size={18}
            stroke={1.75}
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-gray-400"
          />
        )}
        <input
          id={idCampo}
          aria-invalid={error ? true : undefined}
          aria-describedby={mensaje ? idMensaje : undefined}
          className={[
            'w-full rounded-full bg-white text-gray-900 ring-1 ring-inset placeholder:text-gray-400',
            'focus:ring-2 focus:outline-none',
            'disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-500',
            error ? 'ring-red-500 focus:ring-red-600' : 'ring-gray-300 focus:ring-teal-600',
            Icono ? 'pr-4 pl-10' : 'px-4',
            estilosTamano[size],
          ].join(' ')}
          {...resto}
        />
      </div>

      {mensaje && (
        <p id={idMensaje} className={`px-1 text-sm ${error ? 'text-red-600' : 'text-gray-500'}`}>
          {mensaje}
        </p>
      )}
    </div>
  )
}
