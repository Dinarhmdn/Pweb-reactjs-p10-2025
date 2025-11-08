import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { api } from "../services/api";

interface Book {
  id: string;
  title: string;
  writer: string;
  publisher: string;
  publication_year: number;
  description?: string;
  price: number;
  stock_quantity: number;
  genre?: { id: string; name: string };
}

export default function BookDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const res = await api.get(`/books/${id}`);
        setBook(res.data);
      } catch {
        setError("Gagal memuat detail buku");
      } finally {
        setLoading(false);
      }
    };
    fetchBook();
  }, [id]);

  if (loading) return <p className="p-6">⏳ Memuat detail buku...</p>;
  if (error) return <p className="p-6 text-red-600">{error}</p>;
  if (!book) return <p className="p-6 text-gray-500">Buku tidak ditemukan.</p>;

  return (
    <div className="p-6 bg-gray-100 min-h-screen text-gray-900">
      <button
        onClick={() => navigate(-1)}
        className="mb-4 bg-indigo-600 text-white px-4 py-1 rounded hover:bg-indigo-700 transition"
      >
        ← Kembali
      </button>

      <div className="bg-white shadow-md rounded-lg p-6">
        <h1 className="text-3xl font-bold mb-2 text-indigo-700">{book.title}</h1>
        <p className="text-gray-700">Penulis: <b>{book.writer}</b></p>
        <p className="text-gray-700">Penerbit: <b>{book.publisher}</b></p>
        <p className="text-gray-700">Tahun: <b>{book.publication_year}</b></p>
        <p className="text-gray-700">Harga: <b>Rp {book.price.toLocaleString()}</b></p>
        <p className="text-gray-700">Stok: <b>{book.stock_quantity}</b></p>
        <p className="text-gray-700">Genre: <b>{book.genre?.name || "-"}</b></p>
        {book.description && (
          <p className="mt-4 text-gray-700 whitespace-pre-line">
            {book.description}
          </p>
        )}
      </div>
    </div>
  );
}
