
const parcelEvents = require("../events/parcelEvents");

parcelEvents.on("parcel-booked", async (data) => {
    try {
        console.log("[NOTIFY] start", new Date().toISOString());

        await new Promise(resolve => setTimeout(resolve, 2000));

        console.log("[NOTIFY] SMS sent to:", data.email);
        console.log("[NOTIFY] Tracking ID:", data.trackingId);
        console.log("[NOTIFY] Destination:", data.destinationCity);

        console.log("[NOTIFY] done", new Date().toISOString());
    } catch (error) {
        console.error("[NOTIFY] Error:", error.message);
    }
});
