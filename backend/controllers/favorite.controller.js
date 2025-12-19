const { Favorite, Exercise } = require("../src/db");
const mongoose = require("mongoose");

exports.getFavorites = async (req, res) => {
  try {
    const userId = req.user.id;

    const favorites = await Favorite.find({ userId }).populate("exerciseId");
    const exercises = favorites.map((fav) => fav.exerciseId).filter(ex => ex !== null);
    res.json(exercises);
  } catch (err) {
    console.error("Error fetching favorites:", err);
    res.status(500).json({ error: "Failed to fetch favorites" });
  }
};

exports.addFavorite = async (req, res) => {
  try {
    const userId = req.user.id;
    const { exerciseId } = req.body;

    if (!exerciseId) {
      return res.status(400).json({ error: "Exercise ID is required" });
    }

    // Validate ObjectId format
    if (!mongoose.Types.ObjectId.isValid(exerciseId)) {
      return res.status(400).json({ error: "Invalid exercise ID format" });
    }

    // Check if exercise exists
    const exercise = await Exercise.findById(exerciseId);
    if (!exercise) {
      return res.status(404).json({ error: "Exercise not found" });
    }

    const existingFavorite = await Favorite.findOne({ userId, exerciseId });

    if (existingFavorite) {
      return res.status(409).json({ error: "Exercise already in favorites" });
    }

    const favorite = new Favorite({
      userId,
      exerciseId,
    });

    const savedFavorite = await favorite.save();
    res.json({ message: "Exercise added to favorites", id: savedFavorite._id });
  } catch (err) {
    console.error("Error adding favorite:", err);
    if (err.code === 11000) {
      return res.status(409).json({ error: "Exercise already in favorites" });
    }
    res.status(500).json({ error: "Failed to add favorite" });
  }
};

exports.removeFavorite = async (req, res) => {
  try {
    const userId = req.user.id;
    const { exerciseId } = req.params;

    // Validate ObjectId format
    if (!mongoose.Types.ObjectId.isValid(exerciseId)) {
      return res.status(400).json({ error: "Invalid exercise ID format" });
    }

    const favorite = await Favorite.findOneAndDelete({ userId, exerciseId });

    if (!favorite) {
      return res.status(404).json({ error: "Favorite not found" });
    }

    res.json({ message: "Exercise removed from favorites" });
  } catch (err) {
    console.error("Error removing favorite:", err);
    res.status(500).json({ error: "Failed to remove favorite" });
  }
};

exports.isFavorite = async (req, res) => {
  try {
    const userId = req.user.id;
    const { exerciseId } = req.params;

    // Validate ObjectId format
    if (!mongoose.Types.ObjectId.isValid(exerciseId)) {
      return res.status(400).json({ error: "Invalid exercise ID format" });
    }

    const favorite = await Favorite.findOne({ userId, exerciseId });
    res.json({ isFavorite: !!favorite });
  } catch (err) {
    console.error("Error checking favorite:", err);
    res.status(500).json({ error: "Failed to check favorite" });
  }
};
