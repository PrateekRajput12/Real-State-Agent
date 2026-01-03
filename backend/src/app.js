import cors from 'cors'
import express from 'express'
import rateLimit from 'express-rate-limit'
import helmet from 'helmet'
import { z } from 'zod'

import { bookingsRouter } from './routes/bookings.js'
import { leadsRouter } from './routes/leads.js'

const app = express()

const originSchema = z.string().optional()
const corsOrigin = originSchema.parse(process.env.CORS_ORIGIN)

app.use(helmet())
app.use(express.json({ limit: '1mb' }))
app.use(
    cors({
        origin: corsOrigin ? corsOrigin.split(',').map((s) => s.trim()) : true,
        credentials: true,
    }),
)
app.use(
    rateLimit({
        windowMs: 15 * 60 * 1000,
        limit: 80,
        standardHeaders: 'draft-7',
        legacyHeaders: false,
    }),
)

app.get('/api/health', (_req, res) => {
    res.json({ ok: true })
})

app.use('/api/bookings', bookingsRouter)
app.use('/api/leads', leadsRouter)

app.use((err, _req, res, _next) => {
    const status = typeof err?.status === 'number' ? err.status : 500
    const message = err?.message || 'Server error'
    res.status(status).json({ ok: false, message })
})

export default app
