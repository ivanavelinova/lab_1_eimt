import {
  useCallback,
  useEffect,
  useState
}
from 'react';

import bookApi from '../api/bookApi.ts';

import type { Book } from '../api/types/books.ts';

const useBookDetails = (id?: string) => {

  const [bookDetails, setBookDetails] =
    useState<Book | null>(null);

  const [loading, setLoading] =
    useState<boolean>(false);

  const fetch = useCallback(async () => {

    if (!id) {
      return;
    }

    setLoading(true);

    try {

      const response =
        await bookApi.findById(id);

      setBookDetails(response.data);

    } catch (err) {

      console.error(err);

    } finally {

      setLoading(false);

    }

  }, [id]);

  useEffect(() => {
    void fetch();
  }, [fetch]);

  return {
    bookDetails,
    loading
  };
};

export default useBookDetails;