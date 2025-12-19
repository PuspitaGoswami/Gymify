const mongoose = require("mongoose");

// Suppress dotenv warnings by filtering console output
const originalLog = console.log;
console.log = function(...args) {
  if (args[0] && typeof args[0] === 'string' && args[0].includes('[dotenv@')) {
    return; // Suppress dotenv messages
  }
  originalLog.apply(console, args);
};

require("dotenv").config();

// Restore console.log after dotenv loads
console.log = originalLog;

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/gymjunkies";

mongoose.connect(MONGODB_URI);

const db = mongoose.connection;

db.on("error", (err) => {
  console.error("MongoDB connection error:", err);
});

db.once("open", () => {
  console.log("Connected to MongoDB database");
});

// User Schema
const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  email: { type: String },
  role: { type: String, default: "user" },
  resetToken: { type: String },
  resetTokenExpiry: { type: Number },
}, { timestamps: true });

// Exercise Schema
const exerciseSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, default: "General" },
  instructions: { type: String, required: true },
  videoLink: { type: String },
  image: { type: String },
}, { timestamps: true });

// Favorite Schema
const favoriteSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  exerciseId: { type: mongoose.Schema.Types.ObjectId, ref: "Exercise", required: true },
}, { timestamps: true });

favoriteSchema.index({ userId: 1, exerciseId: 1 }, { unique: true });

// Workout Plan Schema
const workoutPlanSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  name: { type: String, required: true },
  description: { type: String },
  exercises: [{ type: mongoose.Schema.Types.ObjectId, ref: "Exercise" }],
}, { timestamps: true });

const User = mongoose.model("User", userSchema);
const Exercise = mongoose.model("Exercise", exerciseSchema);
const Favorite = mongoose.model("Favorite", favoriteSchema);
const WorkoutPlan = mongoose.model("WorkoutPlan", workoutPlanSchema);

module.exports = {
  User,
  Exercise,
  Favorite,
  WorkoutPlan,
  connection: db,
};
