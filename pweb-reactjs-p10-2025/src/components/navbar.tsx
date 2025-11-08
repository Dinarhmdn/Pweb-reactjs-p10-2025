import { NavLink, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const email = localStorage.getItem("email");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("email");
    navigate("/login");
  };

  return (
    <nav className="flex items-center justify-between px-8 py-3 bg-indigo-700 text-white shadow-md">
      {/* Logo */}
      <div className="flex items-center gap-2 font-semibold text-lg">
        <img src="/logo.png" alt="Logo" className="w-6 h-6" />
        <span>IT Literature Shop</span>
      </div>

      {/* Menu Navigasi */}
      <div className="flex items-center gap-6">
        <NavLink
          to="/books"
          className={({ isActive }) =>
            isActive
              ? "font-bold text-white transition-all duration-200"
              : "text-indigo-100 hover:text-white transition-all duration-200"
          }
        >
          Books
        </NavLink>

        <NavLink
          to="/transactions"
          className={({ isActive }) =>
            isActive
              ? "font-bold text-white transition-all duration-200"
              : "text-indigo-100 hover:text-white transition-all duration-200"
          }
        >
          Transactions
        </NavLink>

        <NavLink
          to="/add-book"
          className={({ isActive }) =>
            isActive
              ? "font-bold text-white transition-all duration-200"
              : "text-indigo-100 hover:text-white transition-all duration-200"
          }
        >
          Add Book
        </NavLink>

        {/* Email User */}
        <span className="bg-indigo-500 px-3 py-1 rounded-md text-sm">
          {email}
        </span>

        {/* Tombol Logout */}
        <button
          onClick={handleLogout}
          className="bg-black px-4 py-1 rounded-md hover:bg-gray-800 transition-all duration-200"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
