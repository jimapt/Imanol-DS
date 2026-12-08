import {
  IconCalendarEvent,
  IconChartBar,
  IconDental,
  IconEye,
  IconHeartbeat,
  IconMicrophone,
  IconPill,
  IconStethoscope,
} from '@tabler/icons-react'
import type { ReactNode } from 'react'

/*
  Página "Tailwind"
  -----------------
  Esta página enseña los valores que Tailwind trae de serie (por defecto).
  OJO: no son todavía los valores de nuestro design system (Imanol-DS).
  Sirven como punto de partida para ver qué hay y luego elegir los nuestros.
*/

// Los 26 colores que trae Tailwind v4, en el mismo orden que su documentación.
const colores = [
  'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal',
  'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink',
  'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'mauve', 'olive',
  'mist', 'taupe',
]

// Cada color tiene 11 tonos: del 50 (muy claro) al 950 (muy oscuro).
const tonos = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950]

// La escala de espaciado. En Tailwind cada paso vale 0,25rem (4 px):
// "4" significa 4 × 4 px = 16 px. Estos son los pasos más habituales.
const espacios = [
  '0', 'px', '0.5', '1', '1.5', '2', '2.5', '3', '3.5', '4', '5', '6', '7',
  '8', '9', '10', '11', '12', '14', '16', '20', '24', '28', '32', '36', '40',
  '44', '48', '52', '56', '60', '64', '72', '80', '96',
]

function aPixeles(paso: string) {
  if (paso === 'px') return '1 px'
  return `${Number(paso) * 4} px`
}

// Radios de las esquinas (las clases están escritas enteras a propósito,
// así Tailwind las encuentra y las crea).
const radios = [
  { clase: 'rounded-none', valor: '0' },
  { clase: 'rounded-xs', valor: '2 px' },
  { clase: 'rounded-sm', valor: '4 px' },
  { clase: 'rounded-md', valor: '6 px' },
  { clase: 'rounded-lg', valor: '8 px' },
  { clase: 'rounded-xl', valor: '12 px' },
  { clase: 'rounded-2xl', valor: '16 px' },
  { clase: 'rounded-3xl', valor: '24 px' },
  { clase: 'rounded-4xl', valor: '32 px' },
  { clase: 'rounded-full', valor: 'círculo' },
]

// Tamaños de texto.
const textos = [
  { clase: 'text-xs', valor: '12 px' },
  { clase: 'text-sm', valor: '14 px' },
  { clase: 'text-base', valor: '16 px' },
  { clase: 'text-lg', valor: '18 px' },
  { clase: 'text-xl', valor: '20 px' },
  { clase: 'text-2xl', valor: '24 px' },
  { clase: 'text-3xl', valor: '30 px' },
  { clase: 'text-4xl', valor: '36 px' },
  { clase: 'text-5xl', valor: '48 px' },
  { clase: 'text-6xl', valor: '60 px' },
  { clase: 'text-7xl', valor: '72 px' },
  { clase: 'text-8xl', valor: '96 px' },
  { clase: 'text-9xl', valor: '128 px' },
]

// 8 iconos de Tabler relacionados con Osaki.
const iconos = [
  { nombre: 'IconHeartbeat', Icono: IconHeartbeat },
  { nombre: 'IconPill', Icono: IconPill },
  { nombre: 'IconStethoscope', Icono: IconStethoscope },
  { nombre: 'IconCalendarEvent', Icono: IconCalendarEvent },
  { nombre: 'IconDental', Icono: IconDental },
  { nombre: 'IconEye', Icono: IconEye },
  { nombre: 'IconMicrophone', Icono: IconMicrophone },
  { nombre: 'IconChartBar', Icono: IconChartBar },
]

function Seccion({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <section className="mt-12">
      <h2 className="mb-4 text-2xl font-semibold">{titulo}</h2>
      {children}
    </section>
  )
}

function App() {
  return (
    <main className="mx-auto max-w-6xl p-8 text-gray-900">
      <h1 className="text-4xl font-bold">Tailwind</h1>
      <p className="mt-2 max-w-2xl text-gray-600">
        Estos son los valores que Tailwind trae por defecto. Todavía no son los
        de nuestro design system: aquí no hay nombres como "primary" o
        "danger", solo los nombres propios de Tailwind.
      </p>

      <Seccion titulo="Paleta de color">
        <div className="mb-2 grid grid-cols-[6rem_repeat(11,1fr)] gap-1 text-xs text-gray-500">
          <span />
          {tonos.map((tono) => (
            <span key={tono} className="text-center">{tono}</span>
          ))}
        </div>
        <div className="space-y-1">
          {colores.map((color) => (
            <div key={color} className="grid grid-cols-[6rem_repeat(11,1fr)] items-center gap-1">
              <span className="text-sm font-medium">{color}</span>
              {tonos.map((tono) => (
                <div
                  key={tono}
                  title={`${color}-${tono}`}
                  className={`h-10 rounded-md bg-${color}-${tono}`}
                />
              ))}
            </div>
          ))}
        </div>
      </Seccion>

      <Seccion titulo="Escala de espaciado">
        <p className="mb-4 text-sm text-gray-600">
          Cada paso vale 4 px. Se usa en márgenes, rellenos, huecos y tamaños
          (por ejemplo <code>p-4</code>, <code>gap-2</code>, <code>w-12</code>).
        </p>
        <div className="space-y-1">
          {espacios.map((paso) => (
            <div key={paso} className="flex items-center gap-4 text-sm">
              <span className="w-12 font-mono">{paso}</span>
              <span className="w-16 text-gray-500">{aPixeles(paso)}</span>
              <div className={`h-4 bg-sky-500 w-${paso}`} />
            </div>
          ))}
        </div>
      </Seccion>

      <Seccion titulo="Radios">
        <div className="flex flex-wrap gap-6">
          {radios.map(({ clase, valor }) => (
            <div key={clase} className="flex flex-col items-center gap-2 text-sm">
              <div className={`size-20 bg-indigo-200 ${clase}`} />
              <span className="font-mono">{clase}</span>
              <span className="text-gray-500">{valor}</span>
            </div>
          ))}
        </div>
      </Seccion>

      <Seccion titulo="Tamaños de texto">
        <div className="space-y-3">
          {textos.map(({ clase, valor }) => (
            <div key={clase} className="flex items-baseline gap-4">
              <span className="w-20 shrink-0 font-mono text-sm">{clase}</span>
              <span className="w-16 shrink-0 text-sm text-gray-500">{valor}</span>
              <span className={`${clase} truncate`}>Osaki cuida de ti</span>
            </div>
          ))}
        </div>
      </Seccion>

      <Seccion titulo="Iconos de Tabler">
        <div className="grid grid-cols-4 gap-4 sm:grid-cols-8">
          {iconos.map(({ nombre, Icono }) => (
            <div key={nombre} className="flex flex-col items-center gap-2 text-center">
              <Icono size={32} stroke={1.5} />
              <span className="text-xs break-all text-gray-600">{nombre}</span>
            </div>
          ))}
        </div>
      </Seccion>
    </main>
  )
}

export default App
