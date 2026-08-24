import { Link } from "react-router-dom";

function Navigation() {
  return (
    <nav
      style={{
        padding: "18px 8%",
        background: "white",
        borderBottom: "1px solid #eee",
        display: "flex",
        alignItems: "center",
        gap: "30px",
      }}
    >
      <Link
        to="/"
        style={{
          fontSize: "22px",
          fontWeight: "bold",
          color: "#e85d04",
          marginRight: "auto",
          textDecoration: "none",
        }}
      >
        🍔 QuickBite
      </Link>

      <Link to="/" style={{ color: "#333", textDecoration: "none" }}>
        Home
      </Link>

      <Link
        to="/restaurants"
        style={{ color: "#333", textDecoration: "none" }}
      >
        Restaurants
      </Link>

      <Link
        to="/order"
        style={{
          background: "#e85d04",
          color: "white",
          padding: "9px 18px",
          borderRadius: "7px",
          fontWeight: "bold",
          textDecoration: "none",
        }}
      >
        Order Now
      </Link>

      <Link
        to="/admin"
        style={{ color: "#333", textDecoration: "none" }}
      >
        Admin
      </Link>
    </nav>
  );
}

export default Navigation;