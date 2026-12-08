
const express = require("express");
const router = express.Router();

const Parcel = require("../models/Parcel");
const Hub = require("../models/Hub");
const Customer = require("../models/Customer");

const authGuard = require("../middleware/authGuard");
const authorize = require("../middleware/authorize");
const validateParcel = require("../middleware/validateParcel");

const parcelEvents = require("../events/parcelEvents");

// Allowed parcel status flow
const FLOW = {
    booked: "in-transit",
    "in-transit": "out-for-delivery",
    "out-for-delivery": "delivered"
};

// 1. Book a parcel (Customer)
router.post(
    "/",
    authGuard,
    authorize("customer"),
    validateParcel,
    async (req, res, next) => {
        try {
            const { originHubId, destinationCity, weightKg, serviceType } = req.body;

            const hub = await Hub.findById(originHubId);

            if (!hub || !hub.isOperational) {
                return res.status(400).json({
                    success: false,
                    message: "Selected hub is unavailable"
                });
            }

            const customer = await Customer.findById(req.user.id);

            const charge = Math.round(
                (50 + 20 * weightKg) *
                (serviceType === "express" ? 1.5 : 1)
            );

            const trackingId =
                "SP" + Date.now() + Math.floor(Math.random() * 1000);

            const parcel = await Parcel.create({
                trackingId,
                customerId: req.user.id,
                originHubId,
                destinationCity,
                weightKg,
                serviceType,
                charge,
                status: "booked"
            });

            // Send notification asynchronously
            setImmediate(() => {
                parcelEvents.emit("parcel-booked", {
                    trackingId,
                    destinationCity,
                    email: customer.email
                });
            });

            return res.status(201).json({
                success: true,
                message: "Parcel booked successfully",
                parcel
            });

        } catch (error) {
            next(error);
        }
    }
);

// 2. Get customer's parcels
router.get(
    "/my",
    authGuard,
    authorize("customer"),
    async (req, res, next) => {
        try {
            const parcels = await Parcel.find({
                customerId: req.user.id
            })
                .populate("originHubId", "name city")
                .sort({ createdAt: -1 });

            res.json({
                success: true,
                parcels
            });

        } catch (error) {
            next(error);
        }
    }
);

// 3. Get all parcels (Agent Dashboard)
router.get(
    "/agent",
    authGuard,
    authorize("agent"),
    async (req, res, next) => {
        try {
            const parcels = await Parcel.find()
                .populate("customerId", "name email")
                .populate("originHubId", "name city")
                .sort({ createdAt: -1 });

            res.json({
                success: true,
                parcels
            });

        } catch (error) {
            next(error);
        }
    }
);

// 4. Cancel parcel (Owner only, booked status only)
router.patch(
    "/:id/cancel",
    authGuard,
    authorize("customer"),
    async (req, res, next) => {
        try {
            const parcel = await Parcel.findById(req.params.id);

            if (!parcel) {
                return res.status(404).json({
                    success: false,
                    message: "Parcel not found"
                });
            }

            if (String(parcel.customerId) !== req.user.id) {
                return res.status(403).json({
                    success: false,
                    message: "You cannot cancel this parcel"
                });
            }

            if (parcel.status !== "booked") {
                return res.status(400).json({
                    success: false,
                    message: "Only booked parcels can be cancelled"
                });
            }

            parcel.status = "cancelled";
            await parcel.save();

            res.json({
                success: true,
                message: "Parcel cancelled successfully",
                parcel
            });

        } catch (error) {
            next(error);
        }
    }
);

// 5. Update parcel status (Agent only)
router.patch(
    "/:id/status",
    authGuard,
    authorize("agent"),
    async (req, res, next) => {
        try {
            const { status } = req.body;

            const parcel = await Parcel.findById(req.params.id);

            if (!parcel) {
                return res.status(404).json({
                    success: false,
                    message: "Parcel not found"
                });
            }

            const nextStatus = FLOW[parcel.status];

            if (status !== nextStatus) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid status transition"
                });
            }

            parcel.status = status;
            await parcel.save();

            res.json({
                success: true,
                message: "Parcel status updated",
                parcel
            });

        } catch (error) {
            next(error);
        }
    }
);

module.exports = router;
