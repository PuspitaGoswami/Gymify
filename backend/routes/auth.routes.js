const express = require("express");
const router = express.Router();
const controller = require("../controllers/auth.controller");
const { authenticate } = require("../middleware/auth.middleware");

router.post("/register", controller.register);
router.post("/login", controller.login);
router.post("/forgot-password", controller.forgotPassword);
router.post("/reset-password", controller.resetPassword);
router.post("/reset-password-simple", controller.resetPasswordSimple);
router.get("/me", authenticate, (req, res) => {
  res.json({ user: req.user });
});

module.exports = router;
