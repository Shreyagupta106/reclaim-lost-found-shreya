const Item = require("../models/Item");

// CREATE LOST OR FOUND ITEM
const createItem = async (req, res) => {
    try {
        const {
            title,
            description,
            category,
            location,
            date,
            image,
            type
        } = req.body;

        if (
            !title ||
            !description ||
            !category ||
            !location ||
            !date ||
            !type
        ) {
            return res.status(400).json({
                message: "Please fill all required fields."
            });
        }

        const item = await Item.create({
            title,
            description,
            category,
            location,
            date,
            image,
            type,
            userId: req.user._id
        });

        return res.status(201).json({
            message: `${type} item reported successfully.`,
            item
        });

    } catch (error) {
        console.error("Create item error:", error);

        return res.status(500).json({
            message: "Server error while creating item."
        });
    }
};


// GET ALL ITEMS WITH SEARCH AND FILTERS
const getItems = async (req, res) => {
    try {
        const { search, category, location, type, status } = req.query;

        const filter = {};

        if (search) {
            filter.$or = [
                { title: { $regex: search, $options: "i" } },
                { description: { $regex: search, $options: "i" } }
            ];
        }

        if (category) filter.category = category;

        if (location) {
            filter.location = {
                $regex: location,
                $options: "i"
            };
        }

        if (type) filter.type = type;
        if (status) filter.status = status;

        const items = await Item.find(filter)
            .populate("userId", "name email")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            count: items.length,
            items
        });

    } catch (error) {
        console.error("Get items error:", error);

        return res.status(500).json({
            message: "Server error while fetching items."
        });
    }
};


// GET SINGLE ITEM
const getItemById = async (req, res) => {
    try {
        const item = await Item.findById(req.params.id)
            .populate("userId", "name email");

        if (!item) {
            return res.status(404).json({
                message: "Item not found."
            });
        }

        return res.status(200).json({ item });

    } catch (error) {
        return res.status(400).json({
            message: "Invalid item ID."
        });
    }
};


// UPDATE ITEM (ONLY OWNER)
const updateItem = async (req, res) => {
    try {
        const item = await Item.findById(req.params.id);

        if (!item) {
            return res.status(404).json({
                message: "Item not found."
            });
        }

        if (item.userId.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                message: "You are not allowed to update this item."
            });
        }

        const allowedFields = [
            "title",
            "description",
            "category",
            "location",
            "date",
            "image",
            "type",
            "status"
        ];

        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                item[field] = req.body[field];
            }
        }

        await item.save();

        return res.status(200).json({
            message: "Item updated successfully.",
            item
        });

    } catch (error) {
        console.error("Update item error:", error);

        return res.status(400).json({
            message: "Unable to update item. Check the provided data and item ID."
        });
    }
};


// DELETE ITEM (ONLY OWNER)
const deleteItem = async (req, res) => {
    try {
        const item = await Item.findById(req.params.id);

        if (!item) {
            return res.status(404).json({
                message: "Item not found."
            });
        }

        if (item.userId.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                message: "You are not allowed to delete this item."
            });
        }

        await item.deleteOne();

        return res.status(200).json({
            message: "Item deleted successfully."
        });

    } catch (error) {
        console.error("Delete item error:", error);

        return res.status(400).json({
            message: "Unable to delete item. Check the provided item ID."
        });
    }
};


// EXPORT CONTROLLERS
module.exports = {
    createItem,
    getItems,
    getItemById,
    updateItem,
    deleteItem
};