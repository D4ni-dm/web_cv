# Currículum web · Daniel Díaz Millán

Mi currículum como aplicación web, hecho con React. Además de mostrar mi experiencia y formación, sirve como demostración de lo que sé hacer.

**🔗 Demo: [web-cv-theta-nine.vercel.app](https://web-cv-theta-nine.vercel.app/)**
![Captura del currículum web](docs/captura.png)

## Funcionalidades

- 🌙 **Modo oscuro**: se recuerda al recargar y respeta la preferencia del sistema.
- 🌍 **Español / inglés**: todo el contenido traducido, se recuerda al recargar y detecta el idioma del navegador.
- 🐙 **Repositorios de GitHub en directo**: se cargan desde la API de GitHub, con estados de carga y error, sin duplicar los proyectos destacados.
- 🧭 **Barra de navegación fija** con desplazamiento suave a cada sección.
- ✨ **Animaciones de entrada** al hacer scroll, desactivadas si el sistema pide reducir el movimiento.
- 📱 **Diseño adaptado al móvil** y preparado para imprimir o guardar como PDF.

## Tecnologías

- [React](https://react.dev/)
- [Vite](https://vite.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [API de GitHub](https://docs.github.com/rest)
- Desplegado en [Vercel](https://vercel.com/)

## Qué he aprendido

- **Componentes reutilizables** con props y `children` (`Section`, `Card`, `Tag`).
- **Datos separados de la interfaz**, renderizados con `.map()` y `.filter()`.
- **Estado** con `useState` y persistencia con `localStorage`.
- **Context** para compartir el idioma entre todos los componentes.
- **`useEffect`** para pedir datos con `fetch`, manejar errores y sincronizar el `lang` de la página.
- **`useRef` e `IntersectionObserver`** para las animaciones al hacer scroll.
- **Accesibilidad**: `aria-label`, HTML semántico y `prefers-reduced-motion`.

## Ejecutarlo en local

```bash
git clone https://github.com/D4ni-dm/web_cv.git
cd web_cv
npm install
npm run dev
```

## Estructura

```
src/
├── components/   # Componentes de React (una sección por archivo)
├── data/         # Contenido del CV y textos traducidos
├── IdiomaContext.js
├── App.jsx
└── index.css
```

## Contacto

- [LinkedIn](https://www.linkedin.com/in/daniel-díaz-millán-291200339)
- [GitHub](https://github.com/D4ni-dm)