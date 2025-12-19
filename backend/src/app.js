const express = require("express");
const cors = require("cors");

// dotenv is loaded in db.js, no need to load again here

// Import database connection (this will establish MongoDB connection)
require("./db");

const authRoutes = require("../routes/auth.routes");
const exerciseRoutes = require("../routes/exercise.routes");
const favoriteRoutes = require("../routes/favorite.routes");
const workoutRoutes = require("../routes/workout.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/exercises", exerciseRoutes);
app.use("/api/favorites", favoriteRoutes);
app.use("/api/workouts", workoutRoutes);

app.get("/", (req, res) => {
  res.json({ message: "Gym-Junkies API running" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;
