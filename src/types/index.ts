export interface Book {
  id: number;
  title: string;
  writer: string;
  publisher?: string;
  price: number;
  stock: number;
  genre: string;
  isbn?: string;
  description?: string;
  publicationYear?: number;
  condition?: string;
  author?: string;
  year?: number;
}

export interface TransactionItem {
  book: Book;
  quantity: number;
}

export interface Transaction {
  id: number;
  items: TransactionItem[];
  totalAmount: number;
  totalPrice: number;
  createdAt: string;
}
