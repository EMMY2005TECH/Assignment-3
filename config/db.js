
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // Connect to MongoDB Atlas using the URI stored in .env
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`);
    // Exit process with failure code if the database cannot connect
    process.exit(1);
  }
};

module.exports = connectDB;