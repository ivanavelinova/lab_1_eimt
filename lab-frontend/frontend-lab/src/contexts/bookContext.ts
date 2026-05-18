import { createContext } from 'react';
import type { Book } from '../api/types/books.ts';
import type { CreateBookDto } from '../api/types/books.ts';

export type BooksContextType = {
  books: Book[];
  loading: boolean;
  onAdd: (data: CreateBookDto) => Promise<void>;
  onEdit: (id: number, data: CreateBookDto) => Promise<void>;
  onDelete: (id: number) => Promise<void>;
};

const BooksContext = createContext<BooksContextType | undefined>(undefined);

export default BooksContext;