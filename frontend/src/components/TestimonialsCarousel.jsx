import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'

function Stars({ rating }) {
    const stars = useMemo(() => {
        return Array.from({ length: 5 }, (_, i) => i < rating)
    }, [rating])

    return (
        <div className="flex items-center gap-1">
            {stars.map((filled, idx) => (
                <Star
                    key={idx}
                    className={`h-4 w-4 ${filled
                            ? 'fill-[rgb(var(--gold))] text-[rgb(var(--gold))]'
                            : 'text-[rgb(var(--border)/0.8)]'
                        }`}
                />
            ))}
        </div>
    )
}

export default function TestimonialsCarousel({ items }) {
    const [index, setIndex] = useState(0)

    useEffect(() => {
        const id = window.setInterval(() => {
            setIndex((i) => (i + 1) % items.length)
        }, 6000)

        return () => window.clearInterval(id)
    }, [items.length])

    const current = items[index]

    return (
        <div className="mx-auto max-w-4xl">
            <div className="relative overflow-hidden rounded-3xl border border-[rgb(var(--border)/0.75)] bg-[rgb(var(--card)/0.7)] p-6 shadow-soft backdrop-blur md:p-10">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={current.name}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -16 }}
                        transition={{ duration: 0.35 }}
                        className="grid gap-6 md:grid-cols-[96px_1fr] md:items-center"
                    >
                        <img
                            src={current.avatar}
                            alt={current.name}
                            className="h-20 w-20 rounded-2xl object-cover ring-1 ring-[rgb(var(--border)/0.75)]"
                            loading="lazy"
                        />
                        <div>
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <div>
                                    <div className="text-lg font-semibold">{current.name}</div>
                                    <div className="text-sm text-[rgb(var(--muted))]">{current.role}</div>
                                </div>
                                <Stars rating={current.rating} />
                            </div>
                            <p className="mt-4 text-base leading-relaxed text-[rgb(var(--muted))]">
                                “{current.quote}”
                            </p>
                        </div>
                    </motion.div>
                </AnimatePresence>

                <div className="mt-8 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        {items.map((_, i) => (
                            <button
                                key={i}
                                type="button"
                                onClick={() => setIndex(i)}
                                className={`h-2.5 w-2.5 rounded-full transition ${i === index
                                        ? 'bg-[rgb(var(--gold))]'
                                        : 'bg-[rgb(var(--border)/0.35)] hover:bg-[rgb(var(--border)/0.5)]'
                                    }`}
                                aria-label={`Go to testimonial ${i + 1}`}
                            />
                        ))}
                    </div>

                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={() => setIndex((i) => (i - 1 + items.length) % items.length)}
                            className="rounded-xl border border-[rgb(var(--border)/0.75)] bg-[rgb(var(--card)/0.6)] p-2 text-[rgb(var(--fg))] transition hover:bg-[rgb(var(--card)/0.8)]"
                            aria-label="Previous"
                        >
                            <ChevronLeft className="h-5 w-5" />
                        </button>
                        <button
                            type="button"
                            onClick={() => setIndex((i) => (i + 1) % items.length)}
                            className="rounded-xl border border-[rgb(var(--border)/0.75)] bg-[rgb(var(--card)/0.6)] p-2 text-[rgb(var(--fg))] transition hover:bg-[rgb(var(--card)/0.8)]"
                            aria-label="Next"
                        >
                            <ChevronRight className="h-5 w-5" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
