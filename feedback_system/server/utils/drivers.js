import mongoose from "mongoose";
import bcrypt from "bcrypt";
import User from "../models/User.model.js";

const MONGO_URL = 'mongodb://localhost:27017/xx';

const drivers = [
  { name: "Driver One", email: "driver1@example.com", password: "driver123" },
  { name: "Driver Two", email: "driver2@example.com", password: "driver123" },
  { name: "Driver Three", email: "driver3@example.com", password: "driver123" },
  { name: "Driver Four", email: "driver4@example.com", password: "driver123" },
  { name: "Driver Five", email: "driver5@example.com", password: "driver123" }
];
async function createDrivers() {
  try {
    await mongoose.connect(MONGO_URL);
    console.log(" Connected to MongoDB");

    for (const d of drivers) {
      const exists = await User.findOne({ email: d.email });

      if (exists) {
        console.log(`Driver with email ${d.email} already exists. Skipping...`);
        continue;
      }

      const hashedPassword = await bcrypt.hash(d.password, 10);

      const driver = await User.create({
        name: d.name,
        email: d.email.toLowerCase(),
        password: hashedPassword,
        role: "Driver"
      });

      console.log(` Created driver: ${driver.name} (${driver.email})`);
    }

    console.log(" Done creating drivers.");
    process.exit(0);

  } catch (err) {
    console.error("Error creating drivers:", err);
    process.exit(1);
  }
}

createDrivers();
