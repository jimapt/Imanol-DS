import {
  IconCalendarEvent,
  IconMessageCircle,
  IconMoodSmile,
  IconPill,
  IconSend,
  IconSparkles,
  IconTrash,
} from '@tabler/icons-react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Badge, Button, Card, Input } from '../components'

/*
  Pantalla "Asistente" (antes)
  ----------------------------
  La conversación con el agente de IA de Osaki, hecha solo con los
  componentes que tenemos hoy (Button, Input, Card y Badge).

  - Arriba: el título y si el asistente está disponible.
  - En medio: el historial de mensajes o, si aún no hay ninguno, el estado vacío.
  - Abajo: el campo para escribir y el botón de enviar.

  Las respuestas del asistente son de mentira (todavía no hay IA conectada):
  sirven para ver cómo queda la pantalla con mensajes.
*/

// Título que sale en el menú de arriba.
export const titulo = 'Asistente (antes)'

type Mensaje = {
  id: number
  autor: 'persona' | 'asistente'
  texto: string
  hora: string
}

const sugerencias = [
  { texto: 'Hoy me siento cansado', icono: IconMoodSmile },
  { texto: '¿Cuándo es mi próxima cita?', icono: IconCalendarEvent },
  { texto: '¿Qué medicación tomo hoy?', icono: IconPill },
]

const conversacionDeEjemplo: Mensaje[] = [
  { id: 1, autor: 'persona', texto: 'Hola, esta semana estoy durmiendo fatal.', hora: '09:12' },
  {
    id: 2,
    autor: 'asistente',
    texto:
      'Siento oír eso. ¿Desde cuándo te pasa? Si quieres, puedo apuntarlo en tus notas para que lo comentes en tu próxima consulta.',
    hora: '09:12',
  },
  { id: 3, autor: 'persona', texto: 'Desde el lunes. Sí, apúntalo, por favor.', hora: '09:13' },
  {
    id: 4,
    autor: 'asistente',
    texto:
      'Hecho: lo he añadido a tus notas. Tu próxima cita de medicina general es el jueves 18 a las 10:30.',
    hora: '09:13',
  },
]

function horaActual() {
  return new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })
}

export default function Antes() {
  const [mensajes, setMensajes] = useState<Mensaje[]>([])
  const [texto, setTexto] = useState('')
  const finalDelHistorial = useRef<HTMLDivElement>(null)

  // Cada vez que llega un mensaje, bajamos hasta el último.
  useEffect(() => {
    finalDelHistorial.current?.scrollIntoView({ behavior: 'smooth' })
  }, [mensajes])

  function enviar(contenido: string) {
    const limpio = contenido.trim()
    if (!limpio) return

    const hora = horaActual()
    setMensajes((anteriores) => [
      ...anteriores,
      { id: anteriores.length + 1, autor: 'persona', texto: limpio, hora },
      {
        id: anteriores.length + 2,
        autor: 'asistente',
        texto: 'Gracias por contármelo. Todavía estoy aprendiendo, pero lo he apuntado en tus notas.',
        hora,
      },
    ])
    setTexto('')
  }

  function alEnviarFormulario(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault()
    enviar(texto)
  }

  const vacio = mensajes.length === 0

  return (
    <div className="mx-auto flex h-full max-w-3xl flex-col bg-white">
      {/* Cabecera */}
      <header className="flex items-center justify-between gap-4 border-b border-gray-200 px-6 py-4">
        <div className="flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-full bg-teal-50 text-teal-700">
            <IconSparkles size={22} stroke={1.75} aria-hidden />
          </span>
          <div>
            <h1 className="text-base font-semibold text-gray-900">Asistente de Osaki</h1>
            <p className="text-sm text-gray-500">Cuéntame cómo te sientes</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Badge color="success" size="sm">
            En línea
          </Badge>
          {!vacio && (
            <Button
              variant="ghost"
              size="sm"
              icon={IconTrash}
              aria-label="Borrar conversación"
              onClick={() => setMensajes([])}
            />
          )}
        </div>
      </header>

      {/* Historial o estado vacío */}
      <div className="flex-1 overflow-y-auto px-6 py-6">
        {vacio ? (
          <div className="flex h-full flex-col items-center justify-center">
            <Card
              variant="filled"
              padding="lg"
              icon={IconMessageCircle}
              title="Aún no habéis hablado"
              description="Escribe abajo cómo te encuentras o empieza con una de estas ideas."
              className="w-full max-w-md"
              footer={
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setMensajes(conversacionDeEjemplo)}
                >
                  Ver una conversación de ejemplo
                </Button>
              }
            >
              <div className="flex flex-col gap-2">
                {sugerencias.map(({ texto: sugerencia, icono }) => (
                  <Button
                    key={sugerencia}
                    variant="secondary"
                    icon={icono}
                    fullWidth
                    className="justify-start"
                    onClick={() => enviar(sugerencia)}
                  >
                    {sugerencia}
                  </Button>
                ))}
              </div>
            </Card>
          </div>
        ) : (
          <ol className="flex flex-col gap-4" aria-label="Historial de mensajes">
            {mensajes.map((mensaje) => {
              const esPersona = mensaje.autor === 'persona'
              return (
                <li
                  key={mensaje.id}
                  className={`flex flex-col gap-1 ${esPersona ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-md rounded-2xl px-4 py-2.5 text-sm ${
                      esPersona
                        ? 'rounded-br-sm bg-teal-600 text-white'
                        : 'rounded-bl-sm bg-gray-100 text-gray-900'
                    }`}
                  >
                    {mensaje.texto}
                  </div>
                  <span className="px-1 text-xs text-gray-400">
                    {esPersona ? 'Tú' : 'Asistente'} · {mensaje.hora}
                  </span>
                </li>
              )
            })}
          </ol>
        )}
        <div ref={finalDelHistorial} />
      </div>

      {/* Campo para escribir */}
      <form
        onSubmit={alEnviarFormulario}
        className="flex items-center gap-2 border-t border-gray-200 px-6 py-4"
      >
        <Input
          aria-label="Escribe un mensaje"
          placeholder="Escribe un mensaje…"
          value={texto}
          onChange={(evento) => setTexto(evento.target.value)}
          size="lg"
          className="flex-1"
          autoComplete="off"
        />
        <Button
          type="submit"
          size="lg"
          icon={IconSend}
          aria-label="Enviar mensaje"
          disabled={!texto.trim()}
        />
      </form>
    </div>
  )
}
