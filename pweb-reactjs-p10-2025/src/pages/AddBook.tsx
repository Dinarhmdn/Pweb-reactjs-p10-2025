import { useState, useEffect, ChangeEvent, FormEvent } from "react";
import { api } from "../services/api";

interface Genre {
  id: number;
  name: string;
}

interface BookForm {
  title: string;
  writer: string;
  publisher: string;
  publication_year: string;
  description: string;
  price: string;
  stock_quantity: string;
  genre_id: string;
}

export default function AddBook() {
  const [genres, setGenres] = useState<Genre[]>([]);
  const [form, setForm] = useState<BookForm>({
    title: "",
    writer: "",
    publisher: "",
    publication_year: "",
    description: "",
    price: "",
    stock_quantity: "",
    genre_id: "",
  });
  const [message, setMessage] = useState("");

  useEffect(() => {
    api
      .get("/genres")
      .then((res) => setGenres(res.data))
      .catch(() => setMessage("Gagal memuat genre"));
  }, []);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      await api.post("/books", form);
      setMessage("✅ Buku berhasil ditambahkan!");
      setForm({
        title: "",
        writer: "",
        publisher: "",
        publication_year: "",
        description: "",
        price: "",
        stock_quantity: "",
        genre_id: "",
      });
    } catch {
      setMessage("❌ Gagal menambahkan buku");
    }
  };

return (
  <div className="p-6 bg-gray-50 min-h-screen text-black">
    <h1 className="text-2xl font-bold mb-4 text-gray-900">Tambah Buku Baru</h1>

    <form onSubmit={handleSubmit} className="grid gap-3 w-96 bg-white p-4 rounded shadow">
      <input
        name="title"
        placeholder="Judul"
        value={form.title}
        onChange={handleChange}
        required
        className="border p-2 rounded"
      />
      <input
        name="writer"
        placeholder="Penulis"
        value={form.writer}
        onChange={handleChange}
        required
        className="border p-2 rounded"
      />
      <input
        name="publisher"
        placeholder="Penerbit"
        value={form.publisher}
        onChange={handleChange}
        required
        className="border p-2 rounded"
      />
      <input
        type="number"
        name="publication_year"
        placeholder="Tahun Terbit"
        value={form.publication_year}
        onChange={handleChange}
        required
        className="border p-2 rounded"
      />
      <textarea
        name="description"
        placeholder="Deskripsi"
        value={form.description}
        onChange={handleChange}
        className="border p-2 rounded"
      />
      <input
        type="number"
        name="price"
        placeholder="Harga"
        value={form.price}
        onChange={handleChange}
        required
        className="border p-2 rounded"
      />
      <input
        type="number"
        name="stock_quantity"
        placeholder="Stok"
        value={form.stock_quantity}
        onChange={handleChange}
        required
        className="border p-2 rounded"
      />

      <select
        name="genre_id"
        value={form.genre_id}
        onChange={handleChange}
        required
        className="border p-2 rounded"
      >
        <option value="">Pilih Genre</option>
        {genres.map((g) => (
          <option key={g.id} value={g.id}>
            {g.name}
          </option>
        ))}
      </select>

      <button
        type="submit"
        className="bg-black text-white py-2 rounded hover:bg-gray-800 transition"
      >
        Tambah Buku
      </button>
    </form>

    {message && <p className="mt-3 text-red-600">{message}</p>}
  </div>
);
}
