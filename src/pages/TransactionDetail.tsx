import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../services/api";
import type { Transaction } from "../types";

export default function TransactionDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [transaction, setTransaction] = useState<Transaction | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchTransaction = async () => {
    try {
      setLoading(true);
      const res = await api.get(`/transactions/${id}`);
      setTransaction(res.data);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to load transaction");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransaction();
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;
  if (!transaction) return <p>Transaction not found</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Transaction ID: {transaction.id}</h1>
      <p>Total Items: {transaction.items.length}</p>
      <p>Total Price: ${transaction.totalPrice}</p>
      <p>Date: {new Date(transaction.createdAt).toLocaleString()}</p>
      <h2>Items:</h2>
      <ul>
        {transaction.items.map((item, index) => (
          <li key={index}>
            {item.book.title} - Quantity: {item.quantity} - Price: ${item.book.price}
          </li>
        ))}
      </ul>
      <button onClick={() => navigate("/transactions")}>Back</button>
    </div>
  );
}
