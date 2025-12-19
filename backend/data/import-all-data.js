const mongoose = require("mongoose");
const fs = require("fs");
const path = require("path");
require("dotenv").config({ silent: true });

const { User, Exercise, Favorite, WorkoutPlan } = require("../src/db");

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/gymjunkies";

async function importAllData() {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI);
    console.log("✅ Connected to MongoDB\n");

    // Read JSON files
    const exercisesData = JSON.parse(
      fs.readFileSync(path.join(__dirname, "exercises.json"), "utf8")
    );
    const usersData = JSON.parse(
      fs.readFileSync(path.join(__dirname, "users.json"), "utf8")
    );

    // Clear existing data (optional - comment out if you want to keep existing data)
    console.log("🗑️  Clearing existing data...");
    await Exercise.deleteMany({});
    await User.deleteMany({});
    await Favorite.deleteMany({});
    await WorkoutPlan.deleteMany({});
    console.log("✅ Cleared existing data\n");

    // Import Exercises
    console.log("📥 Importing exercises...");
    const exercises = await Exercise.insertMany(exercisesData);
    console.log(`✅ Imported ${exercises.length} exercises\n`);

    // Import Users
    console.log("📥 Importing users...");
    const users = await User.insertMany(usersData);
    console.log(`✅ Imported ${users.length} users\n`);

    // Create sample favorites (using first user and first few exercises)
    if (users.length > 0 && exercises.length > 0) {
      console.log("📥 Creating sample favorites...");
      const sampleFavorites = [
        { userId: users[0]._id, exerciseId: exercises[0]._id },
        { userId: users[0]._id, exerciseId: exercises[1]._id },
        { userId: users[0]._id, exerciseId: exercises[2]._id },
      ];
      await Favorite.insertMany(sampleFavorites);
      console.log(`✅ Created ${sampleFavorites.length} sample favorites\n`);
    }

    // Create sample workout plans
    if (users.length > 0 && exercises.length >= 3) {
      console.log("📥 Creating sample workout plans...");
      const samplePlans = [
        {
          userId: users[0]._id,
          name: "Full Body Workout",
          description: "A comprehensive full body workout plan for beginners",
          exercises: [exercises[0]._id, exercises[1]._id, exercises[2]._id],
        },
        {
          userId: users[0]._id,
          name: "Upper Body Strength",
          description: "Focus on building upper body strength",
          exercises: [exercises[3]._id, exercises[4]._id],
        },
      ];
      await WorkoutPlan.insertMany(samplePlans);
      console.log(`✅ Created ${samplePlans.length} sample workout plans\n`);
    }

    console.log("=".repeat(50));
    console.log("🎉 Data import completed successfully!");
    console.log("=".repeat(50));
    console.log("\n📋 Summary:");
    console.log(`   - Exercises: ${exercises.length}`);
    console.log(`   - Users: ${users.length}`);
    console.log(`   - Favorites: ${await Favorite.countDocuments()}`);
    console.log(`   - Workout Plans: ${await WorkoutPlan.countDocuments()}`);
    console.log("\n🔑 Default Login Credentials:");
    console.log("   Username: admin, Password: password123");
    console.log("   Username: testuser, Password: password123");
    console.log("   Username: john_doe, Password: password123");
    console.log("   Username: jane_smith, Password: password123");
    console.log("\n");

    process.exit(0);
  } catch (error) {
    console.error("❌ Error importing data:", error);
    process.exit(1);
  }
}

importAllData();

