const { Exercise } = require("../src/db");

exports.getAllExercises = async (req, res) => {
  try {
    const { search, category } = req.query;
    const query = {};

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
        { instructions: { $regex: search, $options: "i" } },
      ];
    }

    if (category) {
      query.category = category;
    }

    const exercises = await Exercise.find(query).sort({ name: 1 });
    res.json(exercises);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch exercises" });
  }
};

exports.getExerciseById = async (req, res) => {
  try {
    const { id } = req.params;

    const exercise = await Exercise.findById(id);

    if (!exercise) {
      return res.status(404).json({ error: "Exercise not found" });
    }

    res.json(exercise);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch exercise" });
  }
};

exports.addExercise = async (req, res) => {
  try {
    const { name, category, instructions, videoLink, image } = req.body;

    if (!name || !instructions) {
      return res.status(400).json({ error: "Name and instructions are required" });
    }

    const exercise = new Exercise({
      name,
      category: category || "General",
      instructions,
      videoLink: videoLink || null,
      image: image || null,
    });

    const savedExercise = await exercise.save();
    res.json({ message: "Exercise added", id: savedExercise._id });
  } catch (err) {
    res.status(500).json({ error: "Failed to add exercise" });
  }
};

exports.getCategories = async (req, res) => {
  try {
    const categories = await Exercise.distinct("category", { category: { $ne: null } });
    res.json(categories);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch categories" });
  }
};
