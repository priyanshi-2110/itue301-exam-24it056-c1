const express = require("express");
const router = express.Router();
const Hub = require("../models/Hub");
const authGuard = require("../middleware/authGuard");
const authorize = require("../middleware/authorize");
const NodeCache = require("node-cache");

const cache = new NodeCache({ stdTTL: 60 });

// GET all hubs
router.get("/", async (req, res, next) => {
    try {
        const cached = cache.get("hubs:all");

        if (cached) {
            res.set("X-Cache", "HIT");
            return res.json({ success: true, hubs: cached });
        }

        const hubs = await Hub.find();

        cache.set("hubs:all", hubs);

        res.set("X-Cache", "MISS");
        res.json({ success: true, hubs });
    } catch (error) {
        next(error);
    }
});

// Toggle hub operational status
router.patch("/:id", authGuard, authorize("agent"), async (req, res, next) => {
    try {
        const hub = await Hub.findById(req.params.id);

        if (!hub) {
            return res.status(404).json({ success: false, message: "Hub not found" });
        }

        hub.isOperational = !hub.isOperational;
        await hub.save();

        cache.del("hubs:all");

        res.json({ success: true, hub });
    } catch (error) {
        next(error);
    }
});

module.exports = router;