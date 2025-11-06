import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    const storedUser = JSON.parse(localStorage.getItem("registeredUser"));

    if (!storedUser) {
      alert("Belum ada akun terdaftar. Silakan Register dulu.");
      navigate("/register");
      return;
    }

    if (storedUser.email === email && storedUser.password === password) {
      localStorage.setItem("token", "dummyToken");
      localStorage.setItem("userEmail", email);
      alert("Login berhasil!");
      navigate("/books");
    } else {
      alert("Email atau password salah!");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-indigo-700 via-blue-700 to-purple-700">
      <form
        onSubmit={handleLogin}
        className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-2xl w-80 border border-white/20"
      >
        <h2 className="text-2xl font-bold mb-6 text-center text-white drop-shadow">
          Login
        </h2>

        <input
          type="email"
          placeholder="Email"
          className="border border-white/40 bg-white/20 text-white placeholder-gray-200 w-full p-2 mb-4 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-300"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          className="border border-white/40 bg-white/20 text-white placeholder-gray-200 w-full p-2 mb-4 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-300"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button
          type="submit"
          className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-black w-full py-2 rounded-md font-semibold hover:from-yellow-500 hover:to-yellow-600 transition-all"
        >
          Login
        </button>

        <p className="text-sm text-center text-gray-200 mt-4">
          Belum punya akun?{" "}
          <button
            type="button"
            onClick={() => navigate("/register")}
            className="text-yellow-300 hover:underline"
          >
            Daftar di sini
          </button>
        </p>
      </form>
    </div>
  );
}
