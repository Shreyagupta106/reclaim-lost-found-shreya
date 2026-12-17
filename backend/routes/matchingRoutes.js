const express = require("express");
const router = express.Router();

const { findMatches } = require("../controllers/matchingController");

const { protect } = require("../middleware/authMiddleware");

// GET /api/matching/:id
router.get("/:id", protect, findMatches);

module.exports = router;