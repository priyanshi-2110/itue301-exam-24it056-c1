function AdminPanel() {
  return (
    <div style={{ padding: "40px 8%" }}>
      <h1>Admin Panel</h1>
      <p>Welcome to the QuickBite Admin Panel.</p>

      <div
        style={{
          background: "white",
          padding: "20px",
          borderRadius: "12px",
          maxWidth: "500px",
        }}
      >
        <h3>Platform Overview</h3>
        <p>Manage restaurants, customers, and orders.</p>
      </div>
    </div>
  );
}

export default AdminPanel;