import './BookPage.css';

import useBooks from '../../../hooks/useBooks.ts';

import {
  Box,
  Button,
  CircularProgress
}
from '@mui/material';

import BookGrid
from '../../components/book/BookGrid.tsx';

import { useState } from 'react';

import BookDialog
from '../../components/book/BookDialog.tsx';

import useAuth from '../../../hooks/useAuth.ts';

const BooksPage = () => {

  const { user } = useAuth();

  const isAdmin =
    user?.roles.includes(
      'ROLE_ADMINISTRATOR'
    ) ?? false;

  const {
    books,
    loading
  } = useBooks();

  const [
    addBookDialogOpen,
    setAddBookDialogOpen
  ] = useState<boolean>(false);

  return (

    <Box className='books-box'>

      {loading && (

        <Box className='progress-box'>
          <CircularProgress />
        </Box>

      )}

      {!loading && (

        <>

          {isAdmin && (

            <Box
              sx={{
                display: 'flex',
                justifyContent: 'flex-end',
                mb: 2
              }}
            >

              <Button
                variant='contained'
                color='primary'
                onClick={() =>
                  setAddBookDialogOpen(true)
                }
              >
                Add Book
              </Button>

            </Box>

          )}

          <BookGrid books={books} />

          <BookDialog
            open={addBookDialogOpen}
            onClose={() =>
              setAddBookDialogOpen(false)
            }
          />

        </>

      )}

    </Box>
  );
};

export default BooksPage;