const mongoose = require('mongoose');

const connectDB = async () => {
  const options = {
    // Basic settings
    serverSelectionTimeoutMS: 10000, // Timeout after 10s
    socketTimeoutMS: 45000, // Close sockets after 45s
    family: 4, // Use IPv4
    
    // Stability & Performance
    maxPoolSize: 10, // Maintain up to 10 socket connections
    minPoolSize: 2, // Keep at least 2 connections open
    heartbeatFrequencyMS: 30000, // Check server health every 30s
    connectTimeoutMS: 10000, // Timeout initial connection after 10s
    
    // These are handled by Mongoose 6+ automatically, but added for clarity
    autoIndex: true, 
  };

  try {
    console.log(`⏳ Connecting to MongoDB... [URI: ${process.env.MONGO_URI?.split('@').pop()}]`); // Log URI without credentials
    const conn = await mongoose.connect(process.env.MONGO_URI, options);
    
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    
    // Connection stability listeners
    mongoose.connection.on('error', (err) => {
      console.error(`💥 MongoDB Connection Error: ${err.message}`);
    });
    
    mongoose.connection.on('disconnected', () => {
      console.warn('⚠️ MongoDB Disconnected. Reconnecting...');
    });

  } catch (error) {
    console.error(`❌ Error connecting to MongoDB: ${error.message}`);
    // Exponential backoff retry logic could be added here if needed
    throw error;
  }
};

module.exports = connectDB;
