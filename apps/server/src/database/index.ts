import mongoose from "mongoose";

let connected = false;

export async function connectDatabase() {
  if (connected) return;

  try {
    await mongoose.connect(process.env.MONGODB_URI!);

    connected = true;

    console.log("✅ MongoDB Connected");
  } catch (error) {
    console.error("❌ MongoDB Connection Failed");

    console.error(error);

    process.exit(1);
  }
}