import { useNavigate, Outlet, Link } from "react-router-dom";

export default function MainLayout() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const email = localStorage.getItem("email");

  const handleLogout = () => {
    if (confirm("Yakin mau logout?")) {
      localStorage.removeItem("token");
      localStorage.removeItem("email");
      alert("Berhasil logout!");
      navigate("/login");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 🔹 Navbar */}
      <nav className="bg-indigo-700 text-white flex justify-between items-center px-6 py-3 shadow-md">
        <div className="font-bold text-lg flex items-center gap-2">
          <span role="img" aria-label="book">
            📚
          </span>
          IT Literature Shop
        </div>

        <div className="flex items-center gap-5">
          {token && (
            <>
              <Link
                to="/books"
                className="hover:underline hover:text-yellow-300 transition"
              >
                Books
              </Link>

              <Link
                to="/transactions"
                className="hover:underline hover:text-yellow-300 transition"
              >
                Transactions
              </Link>

              <Link
                to="/checkout"
                className="hover:underline hover:text-yellow-300 transition"
              >
                Checkout
              </Link>

              <Link
                to="/add-book"
                className="hover:underline hover:text-yellow-300 transition"
              >
                Add Book
              </Link>
            </>
          )}

          {token ? (
            <>
              <span className="text-sm bg-white/20 px-2 py-1 rounded">
                {email}
              </span>
              <button
                onClick={handleLogout}
                className="bg-red-500 px-3 py-1 rounded hover:bg-red-600 transition"
              >
                Logout
              </button>
            </>
          ) : (
            <button
              onClick={() => navigate("/login")}
              className="bg-yellow-400 text-white px-3 py-1 rounded hover:bg-yellow-500 transition"
            >
              Login
            </button>
          )}
        </div>
      </nav>

      {/* 🔹 Konten utama */}
      <Outlet />
    </div>
  );
}
