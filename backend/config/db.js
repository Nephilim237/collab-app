import mongoose from 'mongoose';

const connection = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ MongoDB is connected.');
    } catch (error) {
        console.error(error.message);
        process.exit(1);
    }
}

export default connection;