const express = require("express");
const jwt = require("jsonwebtoken");
const Customer = require("../models/Customer");

const router = express.Router();

// Register customer
router.post("/register", async (req, res) => {
    try {
        const { name, email, phone, address } = req.body;

        const existingCustomer = await Customer.findOne({ email });

        if (existingCustomer) {
            return res.status(400).json({
                message: "Customer already exists",
            });
        }

        const customer = await Customer.create({
            name,
            email,
            phone,
            address,
        });

        res.status(201).json({
            message: "Customer registered successfully",
            customer,
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
});

// Login customer
router.post("/login", async (req, res) => {
    try {
        const { email } = req.body;

        const customer = await Customer.findOne({ email });

        if (!customer) {
            return res.status(404).json({
                message: "Customer not found",
            });
        }

        const token = jwt.sign(
            {
                customerId: customer._id,
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d",
            }
        );

        res.json({
            message: "Login successful",
            token,
            customer,
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
});

module.exports = router;