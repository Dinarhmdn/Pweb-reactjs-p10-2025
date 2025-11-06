import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Password dan konfirmasi tidak cocok!");
      return;
    }

    const userData = { email, password };
    localStorage.setItem("registeredUser", JSON.stringify(userData));

    alert("Registrasi berhasil! Silakan login.");
    navigate("/login");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-purple-700 via-indigo-700 to-blue-600">
      <form
        onSubmit={handleRegister}
        className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-2xl w-80 border border-white/20"
      >
        <h2 className="text-2xl font-bold mb-6 text-center text-white drop-shadow">
          Register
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

        <input
          type="password"
          placeholder="Confirm Password"
          className="border border-white/40 bg-white/20 text-white placeholder-gray-200 w-full p-2 mb-4 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-300"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
        />

        <button
          type="submit"
          className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-black w-full py-2 rounded-md font-semibold hover:from-yellow-500 hover:to-yellow-600 transition-all"
        >
          Register
        </button>

        <p className="text-sm text-center text-gray-200 mt-4">
          Sudah punya akun?{" "}
          <button
            type="button"
            onClick={() => navigate("/login")}
            className="text-yellow-300 hover:underline"
          >
            Login di sini
          </button>
        </p>
      </form>
    </div>
  );
}
