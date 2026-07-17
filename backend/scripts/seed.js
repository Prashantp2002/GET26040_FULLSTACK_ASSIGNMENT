import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "../src/models/User.js";

dotenv.config();

await mongoose.connect(process.env.MONGO_URI);

console.log("Connected to MongoDB");

// Remove old demo users (optional)
await User.deleteMany({
  email: {
    $in: [
      "admin@insurance.com",
      "priya.agent@insurance.com",
    ],
  },
});

// Passwords will be hashed automatically by the User model
await User.create([
  {
    name: "Admin User",
    email: "admin@insurance.com",
    password: "Admin@123",
    role: "admin",
    isActive: true,
  },
  {
    name: "Priya Verma",
    email: "priya.agent@insurance.com",
    password: "Agent@123",
    role: "agent",
    isActive: true,
  },
]);

console.log("✅ Demo users created successfully");
process.exit();