import type { Book } from "../types";

interface Props {
  book: Book;
  onDelete?: (id: number) => void;
}

export default function BookCard({ book, onDelete }: Props) {
  return (
    <div style={{ border: "1px solid #ccc", padding: "10px", margin: "10px" }}>
      <h3>{book.title}</h3>
      <p>Writer: {book.writer}</p>
      <p>Price: ${book.price}</p>
      <p>Stock: {book.stock}</p>
      <p>Genre: {book.genre}</p>
      {onDelete && <button onClick={() => onDelete(book.id)}>Delete</button>}
    </div>
  );
}
