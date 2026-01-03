import { animate, useInView } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

export default function AnimatedCounter({ value, suffix = '', duration = 1.3 }) {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: '-120px' })
    const [current, setCurrent] = useState(0)

    useEffect(() => {
        if (!isInView) return

        const controls = animate(0, value, {
            duration,
            ease: [0.22, 1, 0.36, 1],
            onUpdate: (latest) => setCurrent(Math.round(latest)),
        })

        return () => controls.stop()
    }, [duration, isInView, value])

    return (
        <span ref={ref} className="tabular-nums">
            {current}
            {suffix}
        </span>
    )
}
