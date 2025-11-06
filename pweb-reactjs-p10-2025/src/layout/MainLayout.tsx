import { Outlet } from "react-router-dom";
import Navbar from "../components/navbar";
import Footer from "../components/footer";

export default function MainLayout() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar selalu tampil */}
      <Navbar />

      {/* Konten halaman */}
      <main className="flex-1 bg-gray-50 px-4 py-6">
        <Outlet />
      </main>

      {/* Footer selalu tampil */}
      <Footer />
      </div>
  );
}
