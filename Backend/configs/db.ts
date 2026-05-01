import mongoose from 'mongoose'

const connectDB = async () => {
  try {
    mongoose.connection.on('connected', () =>
      console.log("MongoDB connected")
    )

    const uri = process.env.MONGODB_URI

    if (!uri) {
      throw new Error("MONGODB_URI is not defined in env")
    }

    await mongoose.connect(uri)

  } catch (error) {
    console.error("error connecting to mogo db ",error)
  }
}

export default connectDB