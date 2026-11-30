function ThemeToggle({ oscuro, cambiarTema }) {
    return (
        <button 
            onClick={cambiarTema} 
            aria-label={oscuro ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'} 
            className="w-10 h-10 flex items-center justify-center rounded-full text-xl bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-200"
        >
            {oscuro ? '☀️' : '🌙'}
        </button>
    )
}

export default ThemeToggle