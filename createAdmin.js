// createAdmin.js
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const Admin = require("./model/Auth"); // Changed from User to Admin
const connectDB = require("./utils/db");
require("dotenv").config();

/**
 * A script to create an initial admin user in the database.
 * This should be run once during setup.
 */
async function createAdminUser() {
  try {
    // Connect to the database
    await connectDB();

    const email = "admin@kisanedge.com";
    const password = "password123";

    // Check if an admin user already exists
    const existingAdmin = await Admin.findOne({ email }); // Changed from existingUser and User
    if (existingAdmin) {
      console.log("Admin user already exists.");
      return;
    }

    // Hash the password for security
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create a new admin user instance
    const adminUser = new Admin({
      // Changed from User to Admin
      email: email,
      password: hashedPassword,
    });

    // Save the user to the database
    await adminUser.save();
    console.log("Admin user created successfully!");
    console.log("Email:", email);
    console.log("Password (for first login):", password);
  } catch (error) {
    console.error("Error creating admin user:", error);
  } finally {
    // Disconnect from the database
    await mongoose.disconnect();
    console.log("Disconnected from MongoDB.");
    process.exit(0);
  }
}

createAdminUser();
