import { useState, useEffect } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

interface Genre {
  id: number;
  name: string;
}

export default function AddBook() {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [writer, setWriter] = useState("");
  const [price, setPrice] = useState(0);
  const [stock, setStock] = useState(0);
  const [genre, setGenre] = useState("");
  const [genres, setGenres] = useState<Genre[]>([]);

  useEffect(() => {
    const fetchGenres = async () => {
      try {
        const res = await api.get("/genres");
        setGenres(res.data);
      } catch {}
    };
    fetchGenres();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post("/books", { title, writer, price, stock, genre });
      navigate("/books");
    } catch {
      alert("Failed to add book");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Add Book</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Title</label>
          <input value={title} onChange={(e) => setTitle(e.target.value)} required />
        </div>
        <div>
          <label>Writer</label>
          <input value={writer} onChange={(e) => setWriter(e.target.value)} required />
        </div>
        <div>
          <label>Price</label>
          <input type="number" value={price} onChange={(e) => setPrice(Number(e.target.value))} required />
        </div>
        <div>
          <label>Stock</label>
          <input type="number" value={stock} onChange={(e) => setStock(Number(e.target.value))} required />
        </div>
        <div>
          <label>Genre</label>
          <select value={genre} onChange={(e) => setGenre(e.target.value)} required>
            <option value="">Select genre</option>
            {genres.map((g) => (
              <option key={g.id} value={g.name}>{g.name}</option>
            ))}
          </select>
        </div>
        <button type="submit">Add Book</button>
      </form>
    </div>
  );
}
