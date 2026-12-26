const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log("Database Connnected Successfully");
  } catch (error) {
    console.log("Database Error", error.message);
  }
};

module.exports = connectDB;
