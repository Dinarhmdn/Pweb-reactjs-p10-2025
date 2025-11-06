import { useEffect, useState } from "react";
import api from "../services/api";
import type { Transaction } from "../types";
import { useNavigate } from "react-router-dom";

export default function Transactions() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchId, setSearchId] = useState("");
  const navigate = useNavigate();

  const fetchTransactions = async () => {
    try {
      setLoading(true);
      const res = await api.get("/transactions");
      setTransactions(res.data);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to load transactions");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const filteredTransactions = transactions.filter((t) =>
    t.id.toString().includes(searchId)
  );

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;
  if (transactions.length === 0) return <p>No transactions found</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Transactions</h1>
      <input
        type="text"
        placeholder="Search by ID..."
        value={searchId}
        onChange={(e) => setSearchId(e.target.value)}
        style={{ marginBottom: "10px" }}
      />
      <div>
        {filteredTransactions.map((t) => (
          <div
            key={t.id}
            style={{ border: "1px solid #ccc", margin: "10px", padding: "10px", cursor: "pointer" }}
            onClick={() => navigate(`/transactions/${t.id}`)}
          >
            <p>ID: {t.id}</p>
            <p>Total Items: {t.items.length}</p>
            <p>Total Price: ${t.totalPrice}</p>
            <p>Date: {new Date(t.createdAt).toLocaleString()}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
