import mongoose from 'mongoose'

const connectDb = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      dbName: 'thumblify',
    })
    console.log('Mongodb connected successfully✅')
  } catch (error) {
    console.log('Error in mongodb connection✖️', error)
    process.exit()
  }
}
export default connectDb
