import mongoose from 'mongoose'

const leadSchema = new mongoose.Schema(
    {
        name: { type: String, required: true, trim: true },
        email: { type: String, required: true, trim: true, lowercase: true },
        message: { type: String, required: true, trim: true },
        source: { type: String, default: 'website', trim: true },
    },
    { timestamps: true },
)

export const Lead = mongoose.model('Lead', leadSchema)
