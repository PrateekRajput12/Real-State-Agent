import nodemailer from 'nodemailer'

function bool(value) {
    if (!value) return false
    return String(value).toLowerCase() === 'true'
}

export function createMailer() {
    const host = process.env.SMTP_HOST
    const port = process.env.SMTP_PORT ? Number(process.env.SMTP_PORT) : undefined
    const secure = bool(process.env.SMTP_SECURE)
    const user = process.env.SMTP_USER
    const pass = process.env.SMTP_PASS

    const from = process.env.EMAIL_FROM
    const to = process.env.EMAIL_TO

    const isConfigured = Boolean(host && port && user && pass && from && to)

    console.log('Mailer config:', { host, port, secure, user: user ? 'SET' : 'NOT SET', pass: pass ? 'SET' : 'NOT SET', from, to, isConfigured })

    if (!isConfigured) {
        return {
            isConfigured,
            from,
            to,
            async sendMail() {
                console.warn('Email skipped: missing SMTP config')
                return { skipped: true }
            },
        }
    }

    const transporter = nodemailer.createTransport({
        host,
        port,
        secure,
        auth: { user, pass },
    })

    return {
        isConfigured,
        from,
        to,
        async sendMail({ subject, html, replyTo }) {
            console.log('Sending email:', { subject, replyTo })
            try {
                const result = await transporter.sendMail({
                    from,
                    to,
                    subject,
                    html,
                    replyTo,
                })
                console.log('Email sent:', result)
                return result
            } catch (err) {
                console.error('Email send error:', err)
                throw err
            }
        },
    }
}
