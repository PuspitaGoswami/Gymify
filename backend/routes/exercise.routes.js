const express = require("express");
const router = express.Router();
const controller = require("../controllers/exercise.controller");
const { authenticate, isAdmin } = require("../middleware/auth.middleware");

router.get("/", controller.getAllExercises);
router.get("/categories", controller.getCategories);
router.get("/:id", controller.getExerciseById);
router.post("/", authenticate, controller.addExercise);

module.exports = router;
