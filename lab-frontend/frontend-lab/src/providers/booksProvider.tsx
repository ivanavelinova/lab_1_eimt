import {
  useCallback,
  useEffect,
  useMemo,
  useState
} from 'react';

import type React from 'react';

import bookApi from '../api/bookApi.ts';
import type { Book, CreateBookDto } from '../api/types/books.ts';
import BooksContext from '../contexts/bookContext.ts';

const BooksProvider = ({ children }: { children: React.ReactNode }) => {

  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchBooks = useCallback(async () => {
    setLoading(true);
    try {
      const response = await bookApi.findAll();
      setBooks(response.data);
    } catch (err) {
      console.error('BOOKS FETCH ERROR:', err);
      setBooks([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const onAdd = useCallback(async (data: CreateBookDto) => {
    try {
      await bookApi.add(data);
      await fetchBooks();
    } catch (err) {
      console.error(err);
    }
  }, [fetchBooks]);

  const onEdit = useCallback(async (id: number, data: CreateBookDto) => {
    try {
      await bookApi.edit(id.toString(), data);
      await fetchBooks();
    } catch (err) {
      console.error(err);
    }
  }, [fetchBooks]);

  const onDelete = useCallback(async (id: number) => {
    try {
      await bookApi.delete(id.toString());
      await fetchBooks();
    } catch (err) {
      console.error(err);
    }
  }, [fetchBooks]);

  useEffect(() => {
    void fetchBooks();
  }, [fetchBooks]);

  const value = useMemo(() => ({
    books,
    loading,
    onAdd,
    onEdit,
    onDelete
  }), [books, loading, onAdd, onEdit, onDelete]);

  return (
    <BooksContext.Provider value={value}>
      {children}
    </BooksContext.Provider>
  );
};

export default BooksProvider;