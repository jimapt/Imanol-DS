import { useEffect, useState, type ComponentType } from 'react'
import Tailwind from './Tailwind'

/*
  Índice de Imanol-DS
  -------------------
  Un menú arriba y, debajo, la página elegida. Cada página tiene su propia
  dirección, con "#/" delante:

  - #/            → Inicio (la lista de páginas)
  - #/tailwind    → la página Tailwind
  - #/<nombre>    → cada pantalla de src/screens/ (por ejemplo, #/antes)

  Las pantallas se encuentran solas: basta con crear un archivo en
  src/screens/ (por ejemplo src/screens/citas.tsx) que exporte por defecto
  su componente y, si quieres, un "titulo" para el menú. No hay que
  apuntarlo en ningún sitio más.
*/

type Pagina = {
  ruta: string
  titulo: string
  Componente: ComponentType
}

// Vite busca todos los archivos .tsx de src/screens/ y nos los da ya cargados.
const archivosDePantallas = import.meta.glob<{ default: ComponentType; titulo?: string }>(
  './screens/*.tsx',
  { eager: true },
)

// De "./screens/antes.tsx" sacamos la ruta "antes".
const pantallas: Pagina[] = Object.entries(archivosDePantallas)
  .map(([archivo, modulo]) => {
    const ruta = archivo.replace('./screens/', '').replace('.tsx', '')
    return { ruta, titulo: modulo.titulo ?? ruta, Componente: modulo.default }
  })
  .sort((a, b) => a.titulo.localeCompare(b.titulo, 'es'))

const paginas: Pagina[] = [{ ruta: 'tailwind', titulo: 'Tailwind', Componente: Tailwind }, ...pantallas]

// Lee la ruta de la dirección: "#/antes" → "antes".
function rutaActual() {
  return window.location.hash.replace(/^#\/?/, '')
}

function Inicio() {
  return (
    <div className="mx-auto max-w-3xl p-8 text-gray-900">
      <h1 className="text-4xl font-bold">Imanol-DS</h1>
      <p className="mt-2 text-gray-600">
        El sistema de diseño de Osaki. Elige una página en el menú de arriba o aquí:
      </p>
      <ul className="mt-6 flex flex-col gap-2">
        {paginas.map(({ ruta, titulo }) => (
          <li key={ruta}>
            <a href={`#/${ruta}`} className="font-medium text-teal-700 hover:underline">
              {titulo}
            </a>
            <span className="ml-2 font-mono text-sm text-gray-500">#/{ruta}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function App() {
  const [ruta, setRuta] = useState(rutaActual)

  // Cuando cambia la dirección (al pulsar un enlace del menú), cambiamos de página.
  useEffect(() => {
    const alCambiar = () => setRuta(rutaActual())
    window.addEventListener('hashchange', alCambiar)
    return () => window.removeEventListener('hashchange', alCambiar)
  }, [])

  const pagina = paginas.find((p) => p.ruta === ruta)
  const Componente = pagina?.Componente ?? Inicio

  return (
    <div className="flex h-dvh flex-col bg-white">
      <nav
        aria-label="Páginas"
        className="flex shrink-0 items-center gap-1 overflow-x-auto border-b border-gray-200 bg-white px-4 py-2"
      >
        <a href="#/" className="mr-3 font-bold text-gray-900">
          Imanol-DS
        </a>
        {paginas.map(({ ruta: rutaPagina, titulo }) => {
          const activa = rutaPagina === ruta
          return (
            <a
              key={rutaPagina}
              href={`#/${rutaPagina}`}
              aria-current={activa ? 'page' : undefined}
              className={`rounded-full px-3 py-1.5 text-sm font-medium whitespace-nowrap ${
                activa ? 'bg-teal-50 text-teal-700' : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {titulo}
            </a>
          )
        })}
      </nav>

      <main className="min-h-0 flex-1 overflow-y-auto">
        <Componente />
      </main>
    </div>
  )
}

export default App
