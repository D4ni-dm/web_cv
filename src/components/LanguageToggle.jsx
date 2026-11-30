function LanguageToggle({ idioma, cambiarIdioma }) {
    return (
        <button
            onClick={cambiarIdioma}
            aria-label={idioma === 'es' ? 'Switch to English' : 'Cambiar a español'}
            className="w-10 h-10 flex items-center justify-center rounded-full text-sm font-bold bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-200"
        >
            {idioma === 'es' ? 'EN' : 'ES'}
        </button>
    )
}

export default LanguageToggle