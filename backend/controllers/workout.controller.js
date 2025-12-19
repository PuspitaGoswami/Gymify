const { WorkoutPlan } = require("../src/db");

exports.getWorkoutPlans = async (req, res) => {
  try {
    const userId = req.user.id;

    const plans = await WorkoutPlan.find({ userId })
      .populate("exercises")
      .sort({ createdAt: -1 });

    res.json(plans);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch workout plans" });
  }
};

exports.getWorkoutPlanById = async (req, res) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;

    const plan = await WorkoutPlan.findOne({ _id: id, userId }).populate("exercises");

    if (!plan) {
      return res.status(404).json({ error: "Workout plan not found" });
    }

    res.json(plan);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch workout plan" });
  }
};

exports.createWorkoutPlan = async (req, res) => {
  try {
    const userId = req.user.id;
    const { name, description, exercises } = req.body;

    if (!name || !exercises || !Array.isArray(exercises)) {
      return res.status(400).json({ error: "Name and exercises array are required" });
    }

    const plan = new WorkoutPlan({
      userId,
      name,
      description: description || null,
      exercises,
    });

    const savedPlan = await plan.save();
    res.json({ message: "Workout plan created", id: savedPlan._id });
  } catch (err) {
    res.status(500).json({ error: "Failed to create workout plan" });
  }
};

exports.updateWorkoutPlan = async (req, res) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;
    const { name, description, exercises } = req.body;

    const updateData = {};
    if (name) updateData.name = name;
    if (description !== undefined) updateData.description = description;
    if (exercises) updateData.exercises = exercises;

    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({ error: "No fields to update" });
    }

    const plan = await WorkoutPlan.findOneAndUpdate(
      { _id: id, userId },
      updateData,
      { new: true }
    );

    if (!plan) {
      return res.status(404).json({ error: "Workout plan not found" });
    }

    res.json({ message: "Workout plan updated" });
  } catch (err) {
    res.status(500).json({ error: "Failed to update workout plan" });
  }
};

exports.deleteWorkoutPlan = async (req, res) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;

    const plan = await WorkoutPlan.findOneAndDelete({ _id: id, userId });

    if (!plan) {
      return res.status(404).json({ error: "Workout plan not found" });
    }

    res.json({ message: "Workout plan deleted" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete workout plan" });
  }
};
