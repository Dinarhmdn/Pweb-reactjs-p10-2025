import { useEffect, useState, ChangeEvent, KeyboardEvent } from "react";
import { api } from "../services/api";
import { Link } from "react-router-dom";

interface Genre {
  id: string;
  name: string;
}

interface Book {
  id: string;
  title: string;
  writer: string;
  publisher: string;
  publication_year: number;
  description?: string;
  price: number;
  stock_quantity: number;
  genre?: Genre;
}

export default function Books() {
  const [books, setBooks] = useState<Book[]>([]);
  const [genres, setGenres] = useState<Genre[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");
  const [page, setPage] = useState(1);
  const [limit] = useState(6);

  const fetchBooks = async (
    title = search,
    genre_id = selectedGenre,
    order = sortOrder,
    currentPage = page
  ) => {
    try {
      setLoading(true);
      const params: Record<string, string | number> = {
        page: currentPage,
        limit,
        orderBy: "title",
        order,
      };
      if (title) params.title = title;
      if (genre_id) params.genre_id = genre_id;

      const res = await api.get("/books", { params });
      setBooks(res.data);
      setError(null);
    } catch {
      setError("Gagal memuat data buku");
    } finally {
      setLoading(false);
    }
  };

  const fetchGenres = async () => {
    try {
      const res = await api.get("/genres");
      setGenres(res.data);
    } catch {
      console.warn("Gagal memuat genre");
    }
  };

  useEffect(() => {
    fetchBooks();
    fetchGenres();
  }, []);

  const handleSearchChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
  };

  const handleSearchKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      setPage(1);
      fetchBooks(e.currentTarget.value, selectedGenre, sortOrder, 1);
    }
  };

  const handleGenreChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    setSelectedGenre(value);
    setPage(1);
    fetchBooks(search, value, sortOrder, 1);
  };

  const handleSortChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    setSortOrder(value);
    fetchBooks(search, selectedGenre, value, page);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Yakin ingin menghapus buku ini?")) return;
    try {
      await api.delete(`/books/${id}`);
      setBooks(books.filter((b) => b.id !== id));
    } catch {
      alert("Gagal menghapus buku");
    }
  };

  const handlePrevPage = () => {
    if (page > 1) {
      const newPage = page - 1;
      setPage(newPage);
      fetchBooks(search, selectedGenre, sortOrder, newPage);
    }
  };

  const handleNextPage = () => {
    if (books.length < limit) return; // stop jika sudah akhir
    const newPage = page + 1;
    setPage(newPage);
    fetchBooks(search, selectedGenre, sortOrder, newPage);
  };

  if (loading) return <p className="p-6">Memuat data buku...</p>;
  if (error) return <p className="p-6 text-red-500">{error}</p>;

  return (
    <div className="p-6 bg-gray-100 min-h-screen text-gray-900">
      <h1 className="text-3xl font-extrabold mb-6 flex items-center gap-2 text-indigo-800">
        <span role="img" aria-label="books">📚</span> Daftar Buku
      </h1>

      <div className="flex flex-wrap gap-3 mb-6">
        <input
          type="text"
          placeholder="Cari judul buku (tekan Enter)..."
          value={search}
          onChange={handleSearchChange}
          onKeyDown={handleSearchKey}
          className="border border-gray-300 rounded-md p-2 flex-1 min-w-[200px]"
        />

        <select
          value={selectedGenre}
          onChange={handleGenreChange}
          className="border border-gray-300 rounded-md p-2 min-w-[200px]"
        >
          <option value="">Semua Genre</option>
          {genres.map((g) => (
            <option key={g.id} value={g.id}>
              {g.name}
            </option>
          ))}
        </select>

        <select
          value={sortOrder}
          onChange={handleSortChange}
          className="border border-gray-300 rounded-md p-2 min-w-[200px]"
        >
          <option value="asc">Judul (A–Z / 0–9)</option>
          <option value="desc">Judul (Z–A / 9–0)</option>
        </select>
      </div>

      {books.length === 0 ? (
        <p className="text-gray-600">Tidak ada data buku.</p>
      ) : (
        <div className="grid gap-4">
          {books.map((b) => (
            <div
              key={b.id}
              className="bg-white border border-gray-200 rounded-xl shadow-sm p-5 transition hover:shadow-md"
            >
              <h2 className="font-semibold text-lg text-indigo-700 mb-2 hover:underline">
                <Link to={`/books/${b.id}`}>{b.title}</Link>
              </h2>
              <p className="text-sm text-gray-700">Penulis: <b>{b.writer}</b></p>
              <p className="text-sm text-gray-700">Penerbit: <b>{b.publisher}</b></p>
              <p className="text-sm text-gray-700">Tahun: <b>{b.publication_year}</b></p>
              <p className="text-sm text-gray-700">Harga: <b>Rp {b.price.toLocaleString()}</b></p>
              <p className="text-sm text-gray-700">Stok: <b>{b.stock_quantity}</b></p>
              <p className="text-sm text-gray-700">Genre: <b>{b.genre?.name || "-"}</b></p>
              <button
                onClick={() => handleDelete(b.id)}
                className="mt-3 bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
              >
                Hapus
              </button>
            </div>
          ))}
        </div>
      )}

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
          disabled={books.length < limit}
          className={`px-4 py-2 rounded ${
            books.length < limit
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
