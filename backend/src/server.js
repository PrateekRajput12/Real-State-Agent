import dotenv from 'dotenv'

dotenv.config()

import app from './app.js'
import { connectDb } from './db.js'

const port = Number(process.env.PORT || 8080)

await connectDb()

app.listen(port, () => {
    console.log(`API listening on http://localhost:${port}`)
})
