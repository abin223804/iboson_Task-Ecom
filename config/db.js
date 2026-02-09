import mongoose from 'mongoose'

const connectDB = async () => {

    try {

        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce');
        console.log("Mongodb connected")

    } catch (error) {
        console.error('MongoDb connection error:', error.message);
        process.exit(1)
    }
}

export default connectDB