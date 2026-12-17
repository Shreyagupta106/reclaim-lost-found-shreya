const express = require("express");
const router = express.Router();

const {
    createItem,
    getItems,
    getItemById,
    updateItem,
    deleteItem
} = require("../controllers/itemController");

const { protect } = require("../middleware/authMiddleware");

// GET /api/items
router.get("/", getItems);

// GET /api/items/:id
router.get("/:id", getItemById);

// POST /api/items
router.post("/", protect, createItem);

// PUT /api/items/:id
router.put("/:id", protect, updateItem);

// DELETE /api/items/:id
router.delete("/:id", protect, deleteItem);

module.exports = router;