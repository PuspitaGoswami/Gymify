const express = require("express");
const router = express.Router();
const controller = require("../controllers/favorite.controller");
const { authenticate } = require("../middleware/auth.middleware");

router.get("/", authenticate, controller.getFavorites);
router.post("/", authenticate, controller.addFavorite);
router.delete("/:exerciseId", authenticate, controller.removeFavorite);
router.get("/:exerciseId/check", authenticate, controller.isFavorite);

module.exports = router;

