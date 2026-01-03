import express from 'express'
import { z } from 'zod'

import { Booking } from '../models/Booking.js'
import { createMailer } from '../lib/mailer.js'
import { sendWhatsAppMessage } from '../lib/whatsapp.js'

export const bookingsRouter = express.Router()

const bookingSchema = z.object({
    name: z.string().min(2).max(120),
    email: z.string().email().max(200),
    phone: z.string().min(6).max(30),
    date: z.string().min(4).max(30),
    time: z.string().min(3).max(30),
    purpose: z.string().min(2).max(80),
    details: z.string().max(4000).optional().default(''),
    source: z.string().max(40).optional().default('website'),
})

bookingsRouter.post('/', async (req, res, next) => {
    try {
        const data = bookingSchema.parse(req.body)
        console.log('Received booking:', data)
        const created = await Booking.create(data)

        const mailer = createMailer()
        const subject = `New meeting request: ${data.name} (${data.purpose})`
        const html = `
      <div style="font-family:Arial,sans-serif;line-height:1.5">
        <h2 style="margin:0 0 12px">New Meeting Request</h2>
        <p><b>Name:</b> ${escapeHtml(data.name)}</p>
        <p><b>Email:</b> ${escapeHtml(data.email)}</p>
        <p><b>Phone:</b> ${escapeHtml(data.phone)}</p>
        <p><b>Date:</b> ${escapeHtml(data.date)}</p>
        <p><b>Time:</b> ${escapeHtml(data.time)}</p>
        <p><b>Purpose:</b> ${escapeHtml(data.purpose)}</p>
        <p><b>Details:</b><br/>${escapeHtml(data.details || '').replace(/\n/g, '<br/>')}</p>
      </div>
    `

        const emailResult = await mailer.sendMail({ subject, html, replyTo: data.email })

        // WhatsApp notification to agent
        const agentWhatsAppNumber = process.env.AGENT_WHATSAPP_NUMBER || '918279522851'
        const whatsappMessage = `New meeting request:\nName: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone}\nDate: ${data.date}\nTime: ${data.time}\nPurpose: ${data.purpose}\nDetails: ${data.details || 'N/A'}`
        const whatsappUrl = sendWhatsAppMessage(agentWhatsAppNumber, whatsappMessage)
        console.log('Generated WhatsApp URL:', whatsappUrl)

        res.status(201).json({ ok: true, bookingId: created._id, emailSent: !emailResult?.skipped, whatsappUrl })
    } catch (err) {
        console.error('Booking route error:', err)
        next(err)
    }
})

// GET all bookings if admin want this features
bookingsRouter.get('/getbookings', async (req, res, next) => {
    try {
        const bookings = await Booking.find()
            .sort({ createdAt: -1 }) // latest first

        res.status(200).json({
            ok: true,
            count: bookings.length,
            bookings,
        })
    } catch (err) {
        console.error('Get bookings error:', err)
        next(err)
    }
})

function escapeHtml(str) {
    return String(str)
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#39;')
}
