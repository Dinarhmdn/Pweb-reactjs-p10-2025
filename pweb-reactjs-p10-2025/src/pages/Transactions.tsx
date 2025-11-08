import { useEffect, useState } from "react";
import { api } from "../services/api";

interface Book {
  id: string;
  title: string;
  price: number;
}

interface OrderItem {
  id: string;
  quantity: number;
  book: Book;
}

interface Transaction {
  id: string;
  created_at: string;
  order_items: OrderItem[];
}

export default function Transactions() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [limit] = useState(5); // 🔹 jumlah transaksi per halaman

  const fetchTransactions = async (currentPage = page) => {
    try {
      setLoading(true);
      const res = await api.get("/transactions", {
        params: { page: currentPage, limit },
      });
      setTransactions(res.data);
      setError(null);
    } catch {
      setError("Gagal memuat data transaksi");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const handlePrevPage = () => {
    if (page > 1) {
      const newPage = page - 1;
      setPage(newPage);
      fetchTransactions(newPage);
    }
  };

  const handleNextPage = () => {
    if (transactions.length < limit) return; // 🔹 sudah halaman terakhir
    const newPage = page + 1;
    setPage(newPage);
    fetchTransactions(newPage);
  };

  if (loading) return <p className="p-6">Memuat data transaksi...</p>;
  if (error) return <p className="p-6 text-red-500">{error}</p>;

  return (
    <div className="p-6 bg-gray-100 min-h-screen text-gray-900">
      <h1 className="text-3xl font-extrabold mb-6 text-indigo-800">
        📦 Riwayat Transaksi
      </h1>

      {transactions.length === 0 ? (
        <p className="text-gray-600">Belum ada transaksi.</p>
      ) : (
        <div className="grid gap-4">
          {transactions.map((t) => {
            const totalHarga = t.order_items.reduce(
              (sum, item) => sum + item.book.price * item.quantity,
              0
            );

            return (
              <div
                key={t.id}
                className="bg-white border border-gray-200 rounded-xl shadow-sm p-5"
              >
                <p className="text-sm text-gray-500 mb-2">
                  Tanggal: {new Date(t.created_at).toLocaleString()}
                </p>
                <h2 className="font-semibold text-lg mb-2 text-indigo-700">
                  Transaksi #{t.id.slice(0, 8)}
                </h2>
                <ul className="text-sm text-gray-700 mb-3">
                  {t.order_items.map((item) => (
                    <li key={item.id}>
                      {item.book.title} × {item.quantity} —{" "}
                      <b>Rp {(item.book.price * item.quantity).toLocaleString()}</b>
                    </li>
                  ))}
                </ul>
                <p className="font-semibold text-gray-900">
                  Total: Rp {totalHarga.toLocaleString()}
                </p>
              </div>
            );
          })}
        </div>
      )}

      {/* 🔹 Pagination */}
      <div className="flex justify-center items-center gap-4 mt-8">
        <button
          onClick={handlePrevPage}
          disabled={page === 1}
          className={`px-4 py-2 rounded ${
            page === 1
              ? "bg-gray-300 cursor-not-allowed"
              : "bg-indigo-600 text-white hover:bg-indigo-700"
          }`}
        >
          Sebelumnya
        </button>

        <span className="font-medium text-gray-800">Halaman {page}</span>

        <button
          onClick={handleNextPage}
          disabled={transactions.length < limit}
          className={`px-4 py-2 rounded ${
            transactions.length < limit
              ? "bg-gray-300 cursor-not-allowed"
              : "bg-indigo-600 text-white hover:bg-indigo-700"
          }`}
        >
          Berikutnya
        </button>
      </div>
    </div>
  );
}
