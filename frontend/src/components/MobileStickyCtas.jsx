import { Calendar, MessageCircle, PhoneCall } from 'lucide-react'

function buildWhatsAppLink(number, text) {
    const encoded = encodeURIComponent(text || '')
    return `https://wa.me/${number}?text=${encoded}`
}

export default function MobileStickyCtas({ phoneTel, whatsappNumber, whatsappText }) {
    return (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[rgb(var(--border)/0.75)] bg-[rgb(var(--card)/0.75)] backdrop-blur sm:hidden">
            <div className="mx-auto grid max-w-6xl grid-cols-3">
                <a
                    href={`tel:${phoneTel}`}
                    className="flex items-center justify-center gap-2 px-3 py-3 text-xs font-semibold"
                >
                    <PhoneCall className="h-4 w-4" />
                    Call
                </a>
                <a
                    href={buildWhatsAppLink(whatsappNumber, whatsappText)}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 px-3 py-3 text-xs font-semibold"
                >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp
                </a>
                <a
                    href="#schedule"
                    className="flex items-center justify-center gap-2 px-3 py-3 text-xs font-semibold"
                >
                    <Calendar className="h-4 w-4" />
                    Meeting
                </a>
            </div>
        </div>
    )
}
