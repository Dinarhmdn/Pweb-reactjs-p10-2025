import { Link, useNavigate } from "react-router-dom";
import { logout } from "../services/auth";

export default function Navbar() {
  const navigate = useNavigate();
  const email = localStorage.getItem("email");

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "10px 20px",
        backgroundColor: "#f5f5f5",
        marginBottom: "20px",
      }}
    >
      {/* Kiri: Links */}
      <div style={{ display: "flex", gap: "15px" }}>
        <Link to="/books">Books</Link>
        <Link to="/transactions">Transactions</Link>
      </div>

      {/* Kanan: Email + Logout */}
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        {email && <span>{email}</span>}
        <button onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
}
