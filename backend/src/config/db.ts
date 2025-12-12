import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_DB_URL as string);
    console.log("Database connected");
  } catch (err) {
    console.log("Error connecting to database");
    process.exit(1);
  }
};
