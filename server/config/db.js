import mongoose from "mongoose";

export const connectDB = async () => {
  const mongoURI = process.env.MONGO_URI;

  if (!mongoURI) {
    console.log("Missing MongoDB URL in .env file");
    process.exit(1);
  }

  try {
    mongoose.connection.on('connected', () => {
      console.log("MongoDB connected...");
    });

    await mongoose.connect(mongoURI);
  } catch (error) {
    console.log("Failed to connect to MongoDB", error.message || error);
    process.exit(1);
  }
};
