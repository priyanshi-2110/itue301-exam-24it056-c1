
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function AgentPanel() {
    const { token } = useAuth();
    const [parcels, setParcels] = useState([]);
    const [message, setMessage] = useState("");

    const loadParcels = async () => {
        try {
            const res = await fetch("http://localhost:5000/api/v1/parcels/agent", {
                headers: { Authorization: `Bearer ${token}` }
            });
            const data = await res.json();

            if (!res.ok) {
                setMessage(data.message || "Could not load parcels");
                return;
            }

            setParcels(data.parcels || data);
        } catch {
            setMessage("Server connection failed");
        }
    };

    useEffect(() => {
        loadParcels();
    }, []);

    const updateStatus = async (id, status) => {
        const res = await fetch(
            `http://localhost:5000/api/v1/parcels/${id}/status`,
            {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({ status })
            }
        );

        const data = await res.json();

        if (res.ok) {
            setMessage("Parcel status updated!");
            loadParcels();
        } else {
            setMessage(data.message || "Update failed");
        }
    };

    return (
        <div>
            <h1>Agent Dashboard</h1>
            <p>Manage parcel delivery status</p>
            {message && <p>{message}</p>}

            {parcels.map(p => {
                const nextStatus = {
                    booked: "in-transit",
                    "in-transit": "out-for-delivery",
                    "out-for-delivery": "delivered"
                }[p.status];

                return (
                    <div className="parcel-card" key={p._id}>
                        <h3>{p.trackingId}</h3>
                        <p>Destination: {p.destinationCity}</p>
                        <p>Current status: {p.status}</p>

                        {nextStatus && (
                            <button onClick={() => updateStatus(p._id, nextStatus)}>
                                Mark as {nextStatus}
                            </button>
                        )}
                    </div>
                );
            })}
        </div>
    );
}
