const express = require("express");
const router = express.Router();

const Parcel = require("../models/Parcel");
const Hub = require("../models/Hub");
const Customer = require("../models/Customer");

const authGuard = require("../middleware/authGuard");
const authorize = require("../middleware/authorize");
const validateParcel = require("../middleware/validateParcel");
const parcelEvents = require("../events/parcelEvents");

// Book parcel
router.post("/", authGuard, authorize("customer"), validateParcel, async (req, res, next) => {
    try {
        const { originHubId, destinationCity, weightKg, serviceType } = req.body;

        const hub = await Hub.findById(originHubId);

        if (!hub || !hub.isOperational) {
            return res.status(400).json({
                success: false,
                message: "Invalid or non-operational hub"
            });
        }

        const customer = await Customer.findById(req.user.id);

        const multiplier = serviceType === "express" ? 1.5 : 1;
        const charge = Math.round((50 + 20 * weightKg) * multiplier);

        const trackingId = "SP" + Date.now() + Math.floor(Math.random() * 1000);

        const parcel = await Parcel.create({
            trackingId,
            customerId: req.user.id,
            originHubId,
            destinationCity,
            weightKg,
            serviceType,
            charge
        });

        // Background notification; do not wait for it
        setImmediate(() => {
            parcelEvents.emit("parcel-booked", {
                trackingId,
                destinationCity,
                customerEmail: customer.email
            });
        });

        res.status(201).json({
            success: true,
            message: "Parcel booked successfully",
            parcel
        });
    } catch (error) {
        next(error);
    }
});

// Get customer's parcels
router.get("/my", authGuard, authorize("customer"), async (req, res, next) => {
    try {
        const parcels = await Parcel.find({ customerId: req.user.id })
            .populate("originHubId", "name city")
            .sort({ createdAt: -1 });

        res.json({ success: true, parcels });
    } catch (error) {
        next(error);
    }
});

// Cancel own parcel
router.patch("/:id/cancel", authGuard, async (req, res, next) => {
    try {
        const parcel = await Parcel.findById(req.params.id);

        if (!parcel) {
            return res.status(404).json({ success: false, message: "Parcel not found" });
        }

        if (String(parcel.customerId) !== req.user.id) {
            return res.status(403).json({ success: false, message: "Not your parcel" });
        }

        if (parcel.status !== "booked") {
            return res.status(400).json({ success: false, message: "Cannot cancel this parcel" });
        }

        parcel.status = "cancelled";
        await parcel.save();

        res.json({ success: true, parcel });
    } catch (error) {
        next(error);
    }
});

// Agent updates parcel status
router.patch("/:id/status", authGuard, authorize("agent"), async (req, res, next) => {
    try {
        const parcel = await Parcel.findById(req.params.id);

        if (!parcel) {
            return res.status(404).json({ success: false, message: "Parcel not found" });
        }

        const FLOW = ["booked", "in-transit", "out-for-delivery", "delivered"];
        const current = FLOW.indexOf(parcel.status);
        const nextStatus = req.body.status;

        if (current < 0 || FLOW.indexOf(nextStatus) !== current + 1) {
            return res.status(400).json({
                success: false,
                message: "Invalid status transition"
            });
        }

        parcel.status = nextStatus;
        await parcel.save();

        res.json({ success: true, parcel });
    } catch (error) {
        next(error);
    }
});

module.exports = router;