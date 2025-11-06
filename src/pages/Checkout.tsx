import { useState, useEffect } from "react";
import api from "../services/api";
import type { Book } from "../types";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const [books, setBooks] = useState<Book[]>([]);
  const [selectedBooks, setSelectedBooks] = useState<{ [id: number]: number }>({});
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBooks = async () => {
      const res = await api.get("/books");
      setBooks(res.data);
    };
    fetchBooks();
  }, []);

  const handleQuantityChange = (id: number, qty: number) => {
    setSelectedBooks((prev) => ({ ...prev, [id]: qty }));
  };

  const handleCheckout = async () => {
    const items = Object.entries(selectedBooks)
      .filter(([_, qty]) => qty > 0)
      .map(([id, qty]) => ({ bookId: Number(id), quantity: qty }));

    if (items.length === 0) return alert("Pilih minimal 1 buku");

    await api.post("/transactions", { items });
    alert("Transaksi berhasil!");
    navigate("/transactions");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Checkout</h1>
      {books.map((book) => (
        <div key={book.id} style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }}>
          <p>{book.title}</p>
          <p>Stock: {book.stock}</p>
          <input
            type="number"
            min="0"
            max={book.stock}
            value={selectedBooks[book.id] || 0}
            onChange={(e) => handleQuantityChange(book.id, Number(e.target.value))}
          />
        </div>
      ))}
      <button onClick={handleCheckout}>Buat Transaksi</button>
    </div>
  );
}
