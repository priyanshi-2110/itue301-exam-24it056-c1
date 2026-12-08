
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import ParcelCard from "../components/ParcelCard";

export default function MyParcels() {
    const { token, logout } = useAuth();
    const navigate = useNavigate();
    const [parcels, setParcels] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [filter, setFilter] = useState("all");

    const fetchParcels = async () => {
        try {
            const res = await fetch("http://localhost:5000/api/v1/parcels/my", {
                headers: { Authorization: `Bearer ${token}` }
            });

            if (res.status === 401) {
                logout();
                navigate("/");
                return;
            }

            const data = await res.json();
            if (!res.ok) throw new Error(data.message || "Unable to load parcels");

            setParcels(data.parcels || data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchParcels();
    }, []);

    const cancelParcel = async (id) => {
        const res = await fetch(
            `http://localhost:5000/api/v1/parcels/${id}/cancel`,
            {
                method: "PATCH",
                headers: { Authorization: `Bearer ${token}` }
            }
        );

        const data = await res.json();

        if (res.ok) {
            setParcels(old =>
                old.map(p => p._id === id ? { ...p, status: "cancelled" } : p)
            );
        } else {
            alert(data.message || "Cancellation failed");
        }
    };

    const filtered = filter === "all"
        ? parcels
        : parcels.filter(p => p.status === filter);

    if (loading) return <p>Loading parcels...</p>;
    if (error) return <p>{error}</p>;

    return (
        <div>
            <h1>My Parcels</h1>

            <button onClick={() => navigate("/book")}>Book New Parcel</button>

            <p>Filter by status:</p>
            <select value={filter} onChange={e => setFilter(e.target.value)}>
                <option value="all">All</option>
                <option value="booked">Booked</option>
                <option value="in-transit">In Transit</option>
                <option value="out-for-delivery">Out for Delivery</option>
                <option value="delivered">Delivered</option>
                <option value="cancelled">Cancelled</option>
            </select>

            {filtered.length === 0 && <p>No parcels found.</p>}

            {filtered.map(p => (
                <ParcelCard
                    key={p._id}
                    trackingId={p.trackingId}
                    destinationCity={p.destinationCity}
                    weightKg={p.weightKg}
                    serviceType={p.serviceType}
                    status={p.status}
                    charge={p.charge}
                    onCancel={() => cancelParcel(p._id)}
                />
            ))}
        </div>
    );
}
