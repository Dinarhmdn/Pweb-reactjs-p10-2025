import { useEffect, useState } from "react";
import { api } from "../services/api";

interface Book {
  id: string;
  title: string;
  price: number;
  stock_quantity: number;
}

interface Item {
  book_id: string;
  quantity: number;
}

export default function Checkout() {
  const [books, setBooks] = useState<Book[]>([]);
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState<string | null>(null);

  const fetchBooks = async () => {
    try {
      const res = await api.get("/books");
      setBooks(res.data);
    } catch {
      setMessage("Gagal memuat daftar buku");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const handleQuantityChange = (book_id: string, quantity: number) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.book_id === book_id);
      if (existing) {
        return prev.map((i) =>
          i.book_id === book_id ? { ...i, quantity } : i
        );
      } else {
        return [...prev, { book_id, quantity }];
      }
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);

    const filteredItems = items.filter((i) => i.quantity > 0);
    if (filteredItems.length === 0) {
      setMessage("Pilih minimal 1 buku untuk dibeli");
      return;
    }

    try {
      const res = await api.post("/transactions", { items: filteredItems });
      setMessage("✅ Transaksi berhasil dibuat!");
      setItems([]);
    } catch (err: any) {
      setMessage(err.response?.data?.message || "Gagal membuat transaksi");
    }
  };

  if (loading) return <p className="p-6">Memuat data buku...</p>;

  return (
    <div className="p-6 bg-gray-50 min-h-screen text-gray-900">
      <h1 className="text-3xl font-extrabold mb-6 text-indigo-800 flex items-center gap-2">
        🛒 Checkout
      </h1>

      {message && (
        <p
          className={`mb-4 ${
            message.startsWith("✅")
              ? "text-green-600"
              : "text-red-600"
          }`}
        >
          {message}
        </p>
      )}

      <form onSubmit={handleSubmit} className="grid gap-4 max-w-3xl">
        {books.length === 0 ? (
          <p>Tidak ada buku tersedia.</p>
        ) : (
          books.map((b) => (
            <div
              key={b.id}
              className="bg-white border border-gray-200 p-4 rounded-xl shadow-sm flex justify-between items-center"
            >
              <div>
                <h2 className="font-semibold text-lg">{b.title}</h2>
                <p className="text-sm text-gray-600">
                  Harga: Rp {b.price.toLocaleString()} | Stok: {b.stock_quantity}
                </p>
              </div>

              <input
                type="number"
                min="0"
                max={b.stock_quantity}
                value={
                  items.find((i) => i.book_id === b.id)?.quantity || ""
                }
                onChange={(e) =>
                  handleQuantityChange(b.id, Number(e.target.value))
                }
                className="w-20 border rounded-md px-2 py-1 text-center"
                placeholder="Qty"
              />
            </div>
          ))
        )}

        {books.length > 0 && (
          <button
            type="submit"
            className="bg-indigo-700 text-white px-4 py-2 rounded-md mt-4 hover:bg-indigo-800 transition"
          >
            Beli Sekarang
          </button>
        )}
      </form>
    </div>
  );
}
