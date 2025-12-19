const express = require("express");
const router = express.Router();
const controller = require("../controllers/workout.controller");
const { authenticate } = require("../middleware/auth.middleware");

router.get("/", authenticate, controller.getWorkoutPlans);
router.get("/:id", authenticate, controller.getWorkoutPlanById);
router.post("/", authenticate, controller.createWorkoutPlan);
router.put("/:id", authenticate, controller.updateWorkoutPlan);
router.delete("/:id", authenticate, controller.deleteWorkoutPlan);

module.exports = router;

