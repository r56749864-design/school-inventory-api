
const mongoose = require('mongoose');

let isConnected = false;

const connectDB = async () => {
  // Gunakan koneksi yang sudah aktif.
  if (mongoose.connection.readyState === 1) {
    isConnected = true;
    return;
  }

  if (isConnected && mongoose.connection.readyState !== 1) {
    isConnected = false;
  }

  try {
    await mongoose.connect(process.env.MONGO_URI);

    isConnected = true;
    console.log('MongoDB connected successfully!');
  } catch (error) {
    isConnected = false;
    console.error('MongoDB connection failed:', error.message);
    throw error;
  }
};

module.exports = connectDB;
