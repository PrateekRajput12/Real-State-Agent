import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'

export default function Lightbox({ open, onClose, imageUrl, title }) {
    return (
        <AnimatePresence>
            {open ? (
                <motion.div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                >
                    <motion.div
                        className="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-[rgb(var(--border)/0.75)] bg-[rgb(var(--card)/0.7)] shadow-soft backdrop-blur"
                        initial={{ scale: 0.96, y: 10, opacity: 0 }}
                        animate={{ scale: 1, y: 0, opacity: 1 }}
                        exit={{ scale: 0.98, y: 10, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-center justify-between border-b border-[rgb(var(--border)/0.75)] px-4 py-3">
                            <div className="text-sm font-semibold">{title}</div>
                            <button
                                type="button"
                                onClick={onClose}
                                className="rounded-lg p-2 text-[rgb(var(--fg))] transition hover:bg-[rgb(var(--card)/0.85)]"
                                aria-label="Close"
                            >
                                <X className="h-5 w-5" />
                            </button>
                        </div>
                        <div className="p-3">
                            <img
                                src={imageUrl}
                                alt={title}
                                className="h-[70vh] w-full rounded-xl object-cover"
                                loading="lazy"
                            />
                        </div>
                    </motion.div>
                </motion.div>
            ) : null}
        </AnimatePresence>
    )
}
