const express = require("express");
const router = express.Router();
const Customer = require("../models/Customer");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Register
router.post("/register", async (req, res, next) => {
    try {
        const { name, email, password, phone } = req.body || {};

        const existing = await Customer.findOne({ email });

        if (existing) {
            return res.status(409).json({
                success: false,
                message: "Email already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const customer = await Customer.create({
            name,
            email,
            password: hashedPassword,
            phone,
            role: "customer"
        });

        res.status(201).json({
            success: true,
            message: "Registered successfully",
            customer: {
                id: customer._id,
                name: customer.name,
                email: customer.email,
                role: customer.role
            }
        });
    } catch (error) {
        next(error);
    }
});

// Login
router.post("/login", async (req, res, next) => {
    try {
        const { email, password } = req.body || {};

        const customer = await Customer.findOne({ email }).select("+password");

        if (!customer || !(await bcrypt.compare(password, customer.password))) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            { id: customer._id, role: customer.role },
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        );

        res.json({
            success: true,
            token,
            customer: {
                id: customer._id,
                name: customer.name,
                email: customer.email,
                role: customer.role
            }
        });
    } catch (error) {
        next(error);
    }
});

module.exports = router;