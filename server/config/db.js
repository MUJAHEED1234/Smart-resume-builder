const mongoose = require('mongoose');

/**
 * Connect to MongoDB database
 * Returns false if connection fails (app will use in-memory store)
 */
const connectDB = async () => {
  if (!process.env.MONGODB_URI) {
    console.warn('📦 No MONGODB_URI set — running with in-memory storage (data will be lost on restart)');
    return false;
  }
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 3000 // Fail fast if no MongoDB
    });
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    return true;
  } catch (error) {
    console.warn(`⚠️  MongoDB not available: ${error.message}`);
    console.warn('📦 Running with in-memory storage (data will be lost on restart)');
    return false;
  }
};

module.exports = connectDB;
