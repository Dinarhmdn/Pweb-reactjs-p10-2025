import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Navbar() {
  const navigate = useNavigate();
  const [userEmail, setUserEmail] = useState<string | null>(null);

  useEffect(() => {
    // Ambil email user dari localStorage (jika ada)
    const email = localStorage.getItem("userEmail");
    if (email) {
      setUserEmail(email);
    }
  }, []);

  const handleLogout = () => {
    // Hapus token dan email saat logout
    localStorage.removeItem("token");
    localStorage.removeItem("userEmail");
    setUserEmail(null);
    navigate("/login");
  };

  return (
    <nav className="bg-gradient-to-r from-blue-700 via-indigo-700 to-blue-800 text-white shadow-lg sticky top-0 z-50 transition-all duration-300">
      <div className="container mx-auto flex items-center justify-between px-6 py-4">
        {/* Brand */}
        <Link
          to="/"
          className="flex items-center gap-2 font-extrabold text-2xl hover:text-yellow-300 transition-all duration-200"
        >
          <span role="img" aria-label="book">📚</span>
          <span className="tracking-wide">IT Literature Shop</span>
        </Link>

        {/* Navigation */}
        <div className="hidden md:flex items-center gap-8 text-lg">
          <Link to="/books" className="hover:text-yellow-300 transition">Books</Link>
          <Link to="/transactions" className="hover:text-yellow-300 transition">Transactions</Link>
          <Link to="/add-book" className="hover:text-yellow-300 transition">Add Book</Link>
        </div>

        {/* User section */}
        <div className="flex items-center gap-4">
          {userEmail ? (
            <>
              <div className="bg-blue-900 px-3 py-1.5 rounded-lg text-sm font-medium border border-blue-400">
                {userEmail}
              </div>
              <button
                onClick={handleLogout}
                className="bg-gradient-to-r from-red-500 to-red-700 hover:from-red-600 hover:to-red-800 text-white px-4 py-1.5 rounded-lg font-semibold shadow-md transition-all duration-200"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-black px-4 py-1.5 rounded-lg font-semibold shadow-md transition-all duration-200"
            >
              Login
            </Link>
          )}
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="md:hidden bg-blue-900 px-4 py-3 flex justify-around text-sm font-medium border-t border-blue-600">
        <Link to="/books" className="hover:text-yellow-300">Books</Link>
        <Link to="/transactions" className="hover:text-yellow-300">Transactions</Link>
        <Link to="/add-book" className="hover:text-yellow-300">Add</Link>
      </div>
    </nav>
  );
}
