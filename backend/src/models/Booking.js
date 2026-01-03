import mongoose from 'mongoose'

const bookingSchema = new mongoose.Schema(
    {
        name: { type: String, required: true, trim: true },
        email: { type: String, required: true, trim: true, lowercase: true },
        phone: { type: String, required: true, trim: true },
        date: { type: String, required: true, trim: true },
        time: { type: String, required: true, trim: true },
        purpose: { type: String, required: true, trim: true },
        details: { type: String, default: '', trim: true },
        source: { type: String, default: 'website', trim: true },
    },
    { timestamps: true },
)

export const Booking = mongoose.model('Booking', bookingSchema)
