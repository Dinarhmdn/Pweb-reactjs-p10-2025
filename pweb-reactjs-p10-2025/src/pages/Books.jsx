export default function Books() {
  const token = localStorage.getItem("token");

  if (!token) {
    return (
      <div className="flex items-center justify-center h-screen text-red-500">
        <h2>Silakan login terlebih dahulu untuk melihat daftar buku.</h2>
      </div>
    );
  }

  const books = [
    { id: 1, title: "Clean Code", author: "Robert C. Martin" },
    { id: 2, title: "The Pragmatic Programmer", author: "Andy Hunt" },
    { id: 3, title: "You Don't Know JS", author: "Kyle Simpson" },
  ];

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">📚 Daftar Buku</h1>
      <ul className="space-y-2">
        {books.map((b) => (
          <li key={b.id} className="border p-3 rounded-md shadow-sm">
            <p className="font-semibold">{b.title}</p>
            <p className="text-sm text-gray-600">{b.author}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
