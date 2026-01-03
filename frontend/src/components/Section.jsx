import { motion } from 'framer-motion'

export default function Section({ id, eyebrow, title, subtitle, children, className }) {
    return (
        <motion.section
            id={id}
            className={className}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-120px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
            {(eyebrow || title || subtitle) && (
                <div className="mx-auto mb-10 max-w-3xl text-center">
                    {eyebrow ? (
                        <div className="mb-3 text-xs font-semibold uppercase tracking-[0.26em] text-[rgb(var(--muted))]">
                            {eyebrow}
                        </div>
                    ) : null}
                    {title ? (
                        <h2 className="font-display text-3xl leading-tight tracking-tight md:text-4xl">
                            {title}
                        </h2>
                    ) : null}
                    {subtitle ? (
                        <p className="mt-3 text-base leading-relaxed text-[rgb(var(--muted))] md:text-lg">
                            {subtitle}
                        </p>
                    ) : null}
                </div>
            )}
            {children}
        </motion.section>
    )
}
