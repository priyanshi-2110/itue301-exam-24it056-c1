
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function BookParcel() {
    const { token } = useAuth();
    const [hubs, setHubs] = useState([]);
    const [originHubId, setOriginHubId] = useState("");
    const [destinationCity, setDestinationCity] = useState("");
    const [weightKg, setWeightKg] = useState("");
    const [serviceType, setServiceType] = useState("standard");
    const [message, setMessage] = useState("");

    const charge = weightKg
        ? Math.round((50 + 20 * Number(weightKg)) *
            (serviceType === "express" ? 1.5 : 1))
        : 0;

    useEffect(() => {
        fetch("http://localhost:5000/api/v1/hubs")
            .then(res => res.json())
            .then(data => setHubs(data.hubs || data))
            .catch(() => setMessage("Unable to load hubs"));
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const response = await fetch("http://localhost:5000/api/v1/parcels", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify({
                originHubId,
                destinationCity,
                weightKg: Number(weightKg),
                serviceType
            })
        });

        const data = await response.json();
        setMessage(response.ok
            ? `Parcel booked! Tracking ID: ${data.parcel?.trackingId || data.trackingId}`
            : data.message || "Booking failed");
    };

    return (
        <div>
            <h1>Book a Parcel</h1>
            <form onSubmit={handleSubmit}>
                <label>Origin Hub</label><br />
                <select value={originHubId}
                    onChange={e => setOriginHubId(e.target.value)} required>
                    <option value="">Select Hub</option>
                    {hubs.filter(h => h.isOperational).map(h => (
                        <option key={h._id} value={h._id}>
                            {h.name} - {h.city}
                        </option>
                    ))}
                </select><br /><br />

                <input placeholder="Destination City"
                    value={destinationCity}
                    onChange={e => setDestinationCity(e.target.value)} required />
                <br /><br />

                <input type="number" min="0.1" max="30" step="0.1"
                    placeholder="Weight in KG" value={weightKg}
                    onChange={e => setWeightKg(e.target.value)} required />
                <br /><br />

                <select value={serviceType}
                    onChange={e => setServiceType(e.target.value)}>
                    <option value="standard">Standard</option>
                    <option value="express">Express</option>
                </select>
                <p>Estimated Charge: ₹{charge}</p>
                <button type="submit">Book Parcel</button>
            </form>
            <p>{message}</p>
        </div>
    );
}
