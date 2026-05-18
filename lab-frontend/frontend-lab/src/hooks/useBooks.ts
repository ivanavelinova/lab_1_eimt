import { useContext } from 'react';

import BooksContext,
{
  type BooksContextType
}
from '../contexts/bookContext.ts';

const useBooks = () =>
  useContext<BooksContextType>(BooksContext);

export default useBooks;