require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

const requestLogger = require("./middleware/requestLogger");

require("./listeners/notificationListener");

app.use(requestLogger);
app.use(express.json());
app.use(cors());

app.use("/api/v1/auth", require("./routes/authRoutes"));
app.use("/api/v1/hubs", require("./routes/hubRoutes"));
app.use("/api/v1/parcels", require("./routes/parcelRoutes"));

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});

// Global error handler
app.use((err, req, res, next) => {
    console.error(err.message);

    if (err.name === "ValidationError") {
        return res.status(400).json({
            success: false,
            message: Object.values(err.errors).map(e => e.message)
        });
    }

    if (err.code === 11000) {
        return res.status(409).json({
            success: false,
            message: "Duplicate value already exists"
        });
    }

    if (err.name === "CastError") {
        return res.status(400).json({
            success: false,
            message: "Invalid ID"
        });
    }

    res.status(500).json({
        success: false,
        message: "Internal server error"
    });
});

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected");

        app.listen(process.env.PORT || 5000, () => {
            console.log("Server running on port 5000");
        });
    })
    .catch(error => console.log("MongoDB error:", error.message));