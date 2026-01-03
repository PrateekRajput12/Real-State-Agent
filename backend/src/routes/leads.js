import express from 'express'
import { z } from 'zod'

import { Lead } from '../models/Lead.js'
import { createMailer } from '../lib/mailer.js'
import { sendWhatsAppMessage } from '../lib/whatsapp.js'

export const leadsRouter = express.Router()

const leadSchema = z.object({
    name: z.string().min(2).max(120),
    email: z.string().email().max(200),
    message: z.string().min(3).max(4000),
    source: z.string().max(40).optional().default('website'),
})

leadsRouter.post('/', async (req, res, next) => {
    try {
        const data = leadSchema.parse(req.body)
        console.log('Received lead:', data)
        const created = await Lead.create(data)

        const mailer = createMailer()
        const subject = `New lead: ${data.name}`
        const html = `
      <div style="font-family:Arial,sans-serif;line-height:1.5">
        <h2 style="margin:0 0 12px">New Lead</h2>
        <p><b>Name:</b> ${escapeHtml(data.name)}</p>
        <p><b>Email:</b> ${escapeHtml(data.email)}</p>
        <p><b>Message:</b><br/>${escapeHtml(data.message).replace(/\n/g, '<br/>')}</p>
      </div>
    `

        const emailResult = await mailer.sendMail({ subject, html, replyTo: data.email })

        // WhatsApp notification to agent
        const agentWhatsAppNumber = process.env.AGENT_WHATSAPP_NUMBER || '918279522851'
        const whatsappMessage = `New lead:\nName: ${data.name}\nEmail: ${data.email}\nMessage: ${data.message}`
        const whatsappUrl = sendWhatsAppMessage(agentWhatsAppNumber, whatsappMessage)
        console.log('Generated WhatsApp URL:', whatsappUrl)

        res.status(201).json({ ok: true, leadId: created._id, emailSent: !emailResult?.skipped, whatsappUrl })
    } catch (err) {
        console.error('Lead route error:', err)
        next(err)
    }
})

// GET all leads
leadsRouter.get('/', async (req, res, next) => {
    try {
        const leads = await Lead.find()
            .sort({ createdAt: -1 }) // latest first

        res.status(200).json({
            ok: true,
            count: leads.length,
            leads,
        })
    } catch (err) {
        console.error('Get leads error:', err)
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
