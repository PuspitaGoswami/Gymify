const mongoose = require("mongoose");
const fs = require("fs");
const path = require("path");
require("dotenv").config();

const { User, Exercise, Favorite, WorkoutPlan } = require("../src/db");

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/gymjunkies";

async function importData() {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI);
    console.log("Connected to MongoDB");

    // Read JSON files
    const exercisesData = JSON.parse(
      fs.readFileSync(path.join(__dirname, "exercises.json"), "utf8")
    );
    const usersData = JSON.parse(
      fs.readFileSync(path.join(__dirname, "users.json"), "utf8")
    );

    // Clear existing data (optional - comment out if you want to keep existing data)
    console.log("Clearing existing data...");
    await Exercise.deleteMany({});
    await User.deleteMany({});
    await Favorite.deleteMany({});
    await WorkoutPlan.deleteMany({});

    // Import Exercises
    console.log("Importing exercises...");
    const exercises = await Exercise.insertMany(exercisesData);
    console.log(`Imported ${exercises.length} exercises`);

    // Import Users
    console.log("Importing users...");
    const users = await User.insertMany(usersData);
    console.log(`Imported ${users.length} users`);

    // Note: Default password for test users is "password123"
    console.log("\nDefault credentials:");
    console.log("Username: admin, Password: password123");
    console.log("Username: testuser, Password: password123");

    console.log("\nData import completed successfully!");
    process.exit(0);
  } catch (error) {
    console.error("Error importing data:", error);
    process.exit(1);
  }
}

importData();

