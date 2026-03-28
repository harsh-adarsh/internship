const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const connection = await mongoose.connect(process.env.MONGO_URI);
    console.log(`Successfully connected to MongoDB hosted at: ${connection.connection.host}`);
  } catch (error) {
    console.log('Error connecting to database!');
    console.log(error.message);
    process.exit(1); 
  }
};

module.exports = connectDB;
