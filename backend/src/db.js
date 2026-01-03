import mongoose from 'mongoose'

export async function connectDb() {
    const uri = process.env.MONGODB_URI
    if (!uri) {
        throw Object.assign(new Error('MONGODB_URI is required'), { status: 500 })
    }

    mongoose.set('strictQuery', true)
    await mongoose.connect(uri)
    console.log('Connected to MongoDB');
}
