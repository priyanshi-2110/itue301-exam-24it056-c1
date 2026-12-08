module.exports = (req, res, next) => {
    const { destinationCity, weightKg, serviceType } = req.body;

    if (
        !destinationCity ||
        typeof destinationCity !== "string" ||
        !destinationCity.trim() ||
        typeof weightKg !== "number" ||
        !["standard", "express"].includes(serviceType)
    ) {
        return res.status(400).json({
            success: false,
            message: "Invalid parcel details"
        });
    }

    next();
};