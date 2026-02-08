import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const Connection = async () => {
  try {
    await mongoose.connect(process.env.URI as string);
    console.log("Database Connected");
  } catch (error) {
    console.error("Database NOT Connected!", error);
  }
};

export default Connection;
