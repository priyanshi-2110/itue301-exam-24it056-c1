const express = require("express");
const Order = require("../models/Order");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// Create order
router.post("/", authMiddleware, async (req, res) => {
    try {
        const {
            restaurantId,
            items,
            totalAmount,
        } = req.body;

        const order = await Order.create({
            customerId: req.customerId,
            restaurantId,
            items,
            totalAmount,
        });

        res.status(201).json({
            message: "Order placed successfully",
            order,
        });
    } catch (error) {
        res.status(400).json({
            message: error.message,
        });
    }
});

// Get customer's orders
router.get("/my-orders", authMiddleware, async (req, res) => {
    try {
        const orders = await Order.find({
            customerId: req.customerId,
        })
            .populate("restaurantId")
            .populate("customerId");

        res.json(orders);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
});

// Get all orders
router.get("/", async (req, res) => {
    try {
        const orders = await Order.find()
            .populate("customerId")
            .populate("restaurantId");

        res.json(orders);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
});

// Update order status
router.put("/:id/status", async (req, res) => {
    try {
        const { status } = req.body;

        const order = await Order.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true }
        );

        if (!order) {
            return res.status(404).json({
                message: "Order not found",
            });
        }

        res.json({
            message: "Order status updated",
            order,
        });
    } catch (error) {
        res.status(400).json({
            message: error.message,
        });
    }
});

module.exports = router;