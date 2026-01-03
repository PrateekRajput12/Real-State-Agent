import { MessageCircle } from 'lucide-react'

function buildWhatsAppLink(number, text) {
    const encoded = encodeURIComponent(text || '')
    return `https://wa.me/${number}?text=${encoded}`
}

export default function WhatsAppFloat({ number, text }) {
    return (
        <a
            href={buildWhatsAppLink(number, text)}
            target="_blank"
            rel="noreferrer"
            className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-emerald-500 px-4 py-3 text-sm font-semibold text-white shadow-soft transition hover:bg-emerald-600 focus:outline-none focus:ring-4 focus:ring-emerald-500/25"
            aria-label="Chat on WhatsApp"
        >
            <MessageCircle className="h-5 w-5" />
            <span className="hidden sm:inline">WhatsApp</span>
        </a>
    )
}
