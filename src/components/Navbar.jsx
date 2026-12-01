import { useContext, useState } from "react"
import { IdiomaContext } from "../IdiomaContext.js"
import textos from "../data/textos.js"

const secciones = [
    { id: 'sobre-mi', clave: 'sobreMi' },
    { id: 'experiencia', clave: 'experiencia' },
    { id: 'formacion', clave: 'formacion' },
    { id: 'habilidades', clave: 'habilidades' },
    { id: 'proyectos', clave: 'proyectos' },
    { id: 'contacto', clave: 'contacto' },
]

function Navbar({ children }) {
    const idioma = useContext(IdiomaContext)
    const t = textos[idioma]

    const [abierto, setAbierto] = useState(false)

    return (
        <nav className="sticky top-0 z-50 bg-white/70 dark:bg-gray-900/70 backdrop-blur border-b border-gray-200 dark:border-gray-800">
            <div className="max-w-3xl mx-auto px-6 h-14 flex items-center justify-between">
                <ul className="hidden md:flex gap-6 text-sm font-medium">
                    {secciones.map((seccion) => (
                        <li key={seccion.id}>
                            <a 
                                href={`#${seccion.id}`}
                                className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                            >
                                {t[seccion.clave]}
                            </a>
                        </li>
                    ))}
                </ul>
                <div className="ml-auto flex gap-2">
                    {children}
                    <button
                        onClick={() => setAbierto(!abierto)}
                        aria-label={abierto ? t.cerrarMenu : t.abrirMenu}
                        aria-expanded={abierto}
                        aria-controls="menu-movil"
                        className="md:hidden w-10 h-10 flex items-center justify-center rounded-full text-xl bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-200"
                    >
                        {abierto ? '✕' : '☰'}
                    </button>
                </div>
            </div>
            {abierto && (
                <ul id="menu-movil" className="md:hidden px-6 pb-4 flex flex-col gap-1 border-t border-gray-200 dark:border-gray-800">
                    {secciones.map((seccion) => (
                        <li key={seccion.id}>
                            <a 
                                href={`#${seccion.id}`}
                                onClick={() => setAbierto(false)}
                                className="block py-2 font-medium hover:text-blue-600 dark:hover:text-blue-400"
                            >
                                {t[seccion.clave]}
                            </a>
                        </li>
                    ))}
                </ul>
            )}
        </nav>
    )
}

export default Navbar