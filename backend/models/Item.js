const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String,
            required: true,
            trim: true
        },

        category: {
            type: String,
            required: true,
            enum: [
                "Electronics",
                "Documents",
                "Clothing",
                "Accessories",
                "Books",
                "Other"
            ]
        },

        location: {
            type: String,
            required: true,
            trim: true
        },

        date: {
            type: Date,
            required: true
        },

        image: {
            type: String,
            default: ""
        },

        type: {
            type: String,
            required: true,
            enum: ["Lost", "Found"]
        },

        status: {
            type: String,
            enum: ["Active", "Claim Pending", "Returned"],
            default: "Active"
        },

        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Item", itemSchema);