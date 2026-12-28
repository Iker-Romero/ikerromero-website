import mongoose from 'mongoose'
import 'server-only'

// Mongoose waits 30 seconds by default, and a visitor is waiting for the answer
const SERVER_SELECTION_TIMEOUT_MS = 5000

const connectMongoDB = async () => {
  const URI = process.env.MONGODB_URI

  if (!URI) throw new Error('MONGODB_URI is not set')

  await mongoose.connect(URI, {
    serverSelectionTimeoutMS: SERVER_SELECTION_TIMEOUT_MS
  })
}

export default connectMongoDB
