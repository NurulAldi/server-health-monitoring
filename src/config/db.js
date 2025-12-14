const mongoose = require('mongoose');
require('dotenv').config();

/**
 * Koneksi ke MongoDB menggunakan Mongoose
 */
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      // Options untuk menghindari deprecation warnings
    });

    console.log(`MongoDB Connected: ${conn.connection.host}`);
    console.log(`Database Name: ${conn.connection.name}`);
  } catch (error) {
    console.error(`Error connecting to MongoDB: ${error.message}`);
    process.exit(1); // Exit process jika gagal koneksi
  }
};

module.exports = connectDB;
