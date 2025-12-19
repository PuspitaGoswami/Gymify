const fs = require("fs");
const path = require("path");

// Read the original exercise data
const exerciseDataPath = path.join(__dirname, "../../frontend/src/DB/exerciseData.json");
const data = JSON.parse(fs.readFileSync(exerciseDataPath, "utf8"));

// Convert to MongoDB format
const exercises = data.map((ex) => {
  // Determine category
  let category = "General";
  const name = ex.exercise.toLowerCase();
  if (name.includes("pose") || name.includes("stretch") || name.includes("yoga")) {
    category = "Yoga";
  } else if (name.includes("burpee") || name.includes("cardio") || name.includes("run")) {
    category = "Cardio";
  } else if (name.includes("curl") || name.includes("press") || name.includes("squat") || name.includes("deadlift") || name.includes("row")) {
    category = "Strength";
  } else if (name.includes("flexibility") || name.includes("stretch")) {
    category = "Flexibility";
  }

  // Convert instructions array to string
  let instructions = "";
  if (Array.isArray(ex.instructions)) {
    instructions = ex.instructions.join(" ");
  } else if (typeof ex.instructions === "string") {
    instructions = ex.instructions;
  }

  return {
    name: ex.exercise,
    category: category,
    instructions: instructions.trim(),
    videoLink: ex.videoLink ? ex.videoLink.trim() : null,
    image: ex.image ? ex.image.trim() : null,
  };
});

// Write to exercises.json
const outputPath = path.join(__dirname, "exercises.json");
fs.writeFileSync(outputPath, JSON.stringify(exercises, null, 2));
console.log(`✅ Converted ${exercises.length} exercises to MongoDB format`);
console.log(`📁 Saved to: ${outputPath}`);

