/**
 * MongoDB connection helper using Mongoose.
 * Imports mongoose package and connects using MONGODB_URI environment variable.
 */
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      // Modern mongoose features are enabled by default, but we can set timeout limits
      serverSelectionTimeoutMS: 5000, 
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`);
    console.log('Ensure local MongoDB service is running or check your MONGODB_URI in the .env file.');
    console.log('Server is running in mock/offline mode (database disconnected).');
  }
};

module.exports = connectDB;
