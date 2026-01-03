export function sendWhatsAppMessage(number, message) {
    const url = `https://wa.me/${number}?text=${encodeURIComponent(message)}`
    // In a real implementation, you might use Twilio or another API
    // For now, we just return the URL for the frontend to open
    return url
}
