const express = require("express");
const router = express.Router();

const {
    createClaim,
    getMyClaims,
    updateClaimStatus
} = require("../controllers/claimController");

const { protect } = require("../middleware/authMiddleware");

// POST /api/claims - Submit a claim
router.post("/", protect, createClaim);

// GET /api/claims - Get claims for logged-in user's items
router.get("/", protect, getMyClaims);

// PUT /api/claims/:id - Accept or reject a claim
router.put("/:id", protect, updateClaimStatus);

module.exports = router;