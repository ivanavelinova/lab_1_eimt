import './AuthorPage.css';

import useAuthors from '../../../hooks/useAuthors.ts';

import {
  Box,
  Button,
  CircularProgress
}
from '@mui/material';

import AuthorGrid
from '../../components/author/AuthorGrid.tsx';

import { useState } from 'react';

import AuthorDialog
from '../../components/author/AuthorDialog.tsx';

import useAuth from '../../../hooks/useAuth.ts';

const AuthorsPage = () => {

  const { user } = useAuth();

  const isAdmin =
    user?.roles.includes(
      'ROLE_ADMINISTRATOR'
    ) ?? false;

  const {
    authors,
    loading
  } = useAuthors();

  const [
    addAuthorDialogOpen,
    setAddAuthorDialogOpen
  ] = useState<boolean>(false);

  return (

    <Box className='authors-box'>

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
                onClick={() =>
                  setAddAuthorDialogOpen(true)
                }
              >
                Add Author
              </Button>

            </Box>

          )}

          <AuthorGrid authors={authors} />

          <AuthorDialog
            open={addAuthorDialogOpen}
            onClose={() =>
              setAddAuthorDialogOpen(false)
            }
          />

        </>

      )}

    </Box>
  );
};

export default AuthorsPage;