export default function Footer() {
  return (
    <footer className="bg-blue-900 text-gray-100 py-8 mt-10">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
        {/* Left side */}
        <div className="text-center md:text-left mb-4 md:mb-0">
          <h2 className="text-xl font-semibold mb-2">📖 IT Literature Shop</h2>
          <p className="text-sm text-gray-300 max-w-md">
            Platform katalog dan toko buku online yang menyediakan koleksi literatur IT terbaik
            untuk pengembang, mahasiswa, dan pecinta teknologi.
          </p>
        </div>

        {/* Right side (social links) */}
        <div className="flex gap-5 text-gray-300">
          <a href="#" className="hover:text-yellow-300 transition">GitHub</a>
          <a href="#" className="hover:text-yellow-300 transition">Instagram</a>
          <a href="#" className="hover:text-yellow-300 transition">LinkedIn</a>
          <a href="mailto:contact@itliterature.shop" className="hover:text-yellow-300 transition">Email</a>
        </div>
      </div>

      {/* Bottom line */}
      <div className="mt-6 text-center text-gray-400 text-sm border-t border-blue-800 pt-4">
        © {new Date().getFullYear()} IT Literature Shop. All rights reserved.
      </div>
    </footer>
  );
}
