import { useEffect, useRef, useState } from "react"

function Section({ id, titulo, children }) {
    const ref = useRef(null)
    const [visible, setVisible] = useState(false)

    useEffect(() => {
        const observer = new IntersectionObserver(([entrada]) => {
            if (entrada.isIntersecting) {
                setVisible(true)
                observer.disconnect()
            }
        }, {threshold: 0.1 })

        observer.observe(ref.current)
        return () => observer.disconnect()
    }, [])

    return (
        <section
            id={id}
            ref={ref}
            className={`print:opacity-100 print:translate-y-0 mt-12 scroll-mt-24 motion-safe:transition motion-safe:duration-700 ${visible ? 'opacity-100 translate-y-0' : 'motion-safe:opacity-0 motion-safe:translate-y-8'}`}
        >
            <h2 className='text-2xl font-bold text-gray-900 border-b-2 border-blue-600 pb-2 mb-6 dark:text-white dark:border-blue-400'>{titulo}</h2>
            {children}
        </section>
    )
}

export default Section