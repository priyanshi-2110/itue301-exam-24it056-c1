import { useState } from "react";

function OrderPage() {
  const [selectedRestaurant, setSelectedRestaurant] = useState("");
  const [itemName, setItemName] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [deliveryAddress, setDeliveryAddress] = useState("");

  return (
    <div style={{ padding: "40px 8%" }}>
      <h1>Place Your Order</h1>

      <div
        style={{
          background: "white",
          padding: "25px",
          maxWidth: "500px",
          borderRadius: "12px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
        }}
      >
        {/* Restaurant */}
        <label>Select Restaurant</label>

        <select
          value={selectedRestaurant}
          onChange={(e) => setSelectedRestaurant(e.target.value)}
          style={inputStyle}
        >
          <option value="">Choose a restaurant</option>
          <option value="Spice Hub">Spice Hub</option>
          <option value="Pizza Point">Pizza Point</option>
        </select>

        {/* Item */}
        <label>Item Name</label>

        <input
          type="text"
          placeholder="Enter food item"
          value={itemName}
          onChange={(e) => setItemName(e.target.value)}
          style={inputStyle}
        />

        {/* Quantity */}
        <label>Quantity</label>

        <input
          type="number"
          min="1"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          style={inputStyle}
        />

        {/* Address */}
        <label>Delivery Address</label>

        <textarea
          placeholder="Enter delivery address"
          value={deliveryAddress}
          onChange={(e) => setDeliveryAddress(e.target.value)}
          style={inputStyle}
        />

        <button
          type="button"
          style={buttonStyle}
        >
          Place Order
        </button>
      </div>

      {/* Display state */}
      <div style={{ marginTop: "25px" }}>
        <h2>Current Order</h2>

        <p>
          <strong>Restaurant:</strong>{" "}
          {selectedRestaurant || "Not selected"}
        </p>

        <p>
          <strong>Item:</strong>{" "}
          {itemName || "Not entered"}
        </p>

        <p>
          <strong>Quantity:</strong> {quantity}
        </p>

        <p>
          <strong>Address:</strong>{" "}
          {deliveryAddress || "Not entered"}
        </p>
      </div>
    </div>
  );
}

const inputStyle = {
  display: "block",
  width: "100%",
  padding: "10px",
  margin: "8px 0 18px",
  border: "1px solid #ccc",
  borderRadius: "6px",
  boxSizing: "border-box",
};

const buttonStyle = {
  background: "#e85d04",
  color: "white",
  border: "none",
  padding: "12px 20px",
  borderRadius: "7px",
  cursor: "pointer",
  fontWeight: "bold",
};

export default OrderPage;