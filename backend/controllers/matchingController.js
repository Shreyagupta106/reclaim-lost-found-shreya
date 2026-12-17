const Item = require("../models/Item");

// FIND MATCHING ITEMS
const findMatches = async (req, res) => {
    try {
        const item = await Item.findById(req.params.id);

        if (!item) {
            return res.status(404).json({
                message: "Item not found."
            });
        }

        const oppositeType = item.type === "Lost" ? "Found" : "Lost";

        const potentialMatches = await Item.find({
            _id: { $ne: item._id },
            type: oppositeType,
            status: "Active",
            category: item.category
        });

        const matches = potentialMatches.map((candidate) => {
            let score = 40;

            // LOCATION MATCH
            if (
                candidate.location.toLowerCase().includes(
                    item.location.toLowerCase()
                ) ||
                item.location.toLowerCase().includes(
                    candidate.location.toLowerCase()
                )
            ) {
                score += 30;
            }

            // KEYWORD MATCH
            const itemWords = (
                item.title + " " + item.description
            ).toLowerCase().split(/\W+/);

            const candidateText = (
                candidate.title + " " + candidate.description
            ).toLowerCase();

            const commonWords = itemWords.filter(
                word =>
                    word.length > 2 &&
                    candidateText.includes(word)
            );

            const uniqueWords = [...new Set(commonWords)];

            score += Math.min(uniqueWords.length * 5, 30);

            return {
                item: candidate,
                matchScore: Math.min(score, 100)
            };
        });

        matches.sort(
            (a, b) => b.matchScore - a.matchScore
        );

        return res.status(200).json({
            message: "Matching items fetched successfully.",
            count: matches.length,
            matches
        });

    } catch (error) {
        console.error("Matching error:", error);

        return res.status(500).json({
            message: "Unable to find matching items."
        });
    }
};

module.exports = { findMatches };