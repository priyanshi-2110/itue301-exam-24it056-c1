
export default function ParcelCard({
    trackingId,
    destinationCity,
    weightKg,
    serviceType,
    status,
    charge,
    onCancel
}) {
    const colors = {
        booked: "#2563eb",
        "in-transit": "#d97706",
        "out-for-delivery": "#7c3aed",
        delivered: "#16a34a",
        cancelled: "#dc2626"
    };

    return (
        <div className="parcel-card">
            <div className="parcel-header">
                <h3>{trackingId}</h3>
                {serviceType === "express" && (
                    <span className="express-tag">EXPRESS</span>
                )}
            </div>

            <p>📍 Destination: {destinationCity}</p>
            <p>📦 Weight: {weightKg} kg</p>
            <p>🚚 Service: {serviceType.toUpperCase()}</p>

            <div className="parcel-footer">
                <span
                    className="status-badge"
                    style={{
                        backgroundColor: colors[status] || "#64748b"
                    }}
                >
                    {status}
                </span>

                <h3>₹{charge}</h3>
            </div>

            {status === "booked" && (
                <button className="cancel-btn" onClick={onCancel}>
                    Cancel Parcel
                </button>
            )}
        </div>
    );
}
