const Claim = require("../models/Claim");
const Item = require("../models/Item");

// SUBMIT CLAIM
const createClaim = async (req, res) => {
    try {
        const { itemId, message } = req.body;

        if (!itemId || !message) {
            return res.status(400).json({
                message: "Please provide item ID and claim message."
            });
        }

        const item = await Item.findById(itemId);

        if (!item) {
            return res.status(404).json({
                message: "Item not found."
            });
        }

        if (item.userId.toString() === req.user._id.toString()) {
            return res.status(400).json({
                message: "You cannot claim your own item."
            });
        }

        if (item.type !== "Found" || item.status !== "Active") {
            return res.status(400).json({
                message: "This item is not available for claiming."
            });
        }

        const existingClaim = await Claim.findOne({
            itemId,
            claimantId: req.user._id,
            status: "Pending"
        });

        if (existingClaim) {
            return res.status(409).json({
                message: "You already have a pending claim for this item."
            });
        }

        const claim = await Claim.create({
            itemId,
            claimantId: req.user._id,
            message
        });

        item.status = "Claim Pending";
        await item.save();

        return res.status(201).json({
            message: "Claim submitted successfully.",
            claim
        });

    } catch (error) {
        console.error("Create claim error:", error);

        return res.status(400).json({
            message: "Unable to submit claim."
        });
    }
};


// GET CLAIMS FOR ITEM OWNER
const getMyClaims = async (req, res) => {
    try {
        const claims = await Claim.find()
            .populate("itemId")
            .populate("claimantId", "name email")
            .sort({ createdAt: -1 });

        const myClaims = claims.filter(
            claim =>
                claim.itemId &&
                claim.itemId.userId.toString() === req.user._id.toString()
        );

        const submittedClaims = await Claim.find({ claimantId: req.user._id })
            .populate("itemId")
            .populate("claimantId", "name email")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            count: myClaims.length,
            claims: myClaims,
            submittedClaims
        });

    } catch (error) {
        console.error("Get claims error:", error);

        return res.status(500).json({
            message: "Unable to fetch claims."
        });
    }
};


// ACCEPT OR REJECT CLAIM
const updateClaimStatus = async (req, res) => {
    try {
        const { status } = req.body;

        if (!["Accepted", "Rejected"].includes(status)) {
            return res.status(400).json({
                message: "Status must be Accepted or Rejected."
            });
        }

        const claim = await Claim.findById(req.params.id)
            .populate("itemId");

        if (!claim) {
            return res.status(404).json({
                message: "Claim not found."
            });
        }

        const item = claim.itemId;

        if (!item || item.userId.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                message: "You are not allowed to manage this claim."
            });
        }

        if (claim.status !== "Pending") {
            return res.status(400).json({
                message: "This claim has already been processed."
            });
        }

        claim.status = status;
        await claim.save();

        if (status === "Accepted") {
            item.status = "Returned";
            await item.save();

            await Claim.updateMany(
                {
                    itemId: item._id,
                    _id: { $ne: claim._id },
                    status: "Pending"
                },
                {
                    status: "Rejected"
                }
            );
        } else {
            item.status = "Active";
            await item.save();
        }

        return res.status(200).json({
            message: `Claim ${status.toLowerCase()} successfully.`,
            claim
        });

    } catch (error) {
        console.error("Update claim error:", error);

        return res.status(500).json({
            message: "Unable to update claim status."
        });
    }
};


module.exports = {
    createClaim,
    getMyClaims,
    updateClaimStatus
};
