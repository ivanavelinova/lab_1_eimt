import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  Typography
} from '@mui/material';

import InfoIcon from '@mui/icons-material/Info';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

import type { Book } from '../../../api/types/books.ts';

import { useNavigate } from 'react-router';
import { useState } from 'react';

import BookDialog from './BookDialog.tsx';
import DeleteBookDialog from './DeleteBookDialog.tsx';
import useAuth from '../../../hooks/useAuth.ts';

interface BookCardProps {
  book: Book;
}

const BookCard = ({ book }: BookCardProps) => {

  const { user } = useAuth();

  const isAdmin = user?.roles.includes('ROLE_ADMINISTRATOR') ?? false;

  const navigate = useNavigate();

  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  return (
    <>
      <Card sx={{ maxWidth: 300, height: '100%', display: 'flex', flexDirection: 'column' }}>
        <CardContent>
          <Typography variant="h5">{book.name}</Typography>

          <Typography>
            Category: {book.category}
          </Typography>

          <Typography>
            Author: {book.authorName}
          </Typography>

          <Typography>
            State: {book.state}
          </Typography>

          <Typography>
            Available Copies: {book.availableCopies}
          </Typography>
        </CardContent>

        <CardActions sx={{ justifyContent: 'space-between' }}>
          <Button
            startIcon={<InfoIcon />}
            onClick={() => navigate(`/books/${book.id}`)}
          >
            Info
          </Button>

          <Box>
            {isAdmin && (
              <Button
                startIcon={<EditIcon />}
                color="warning"
                onClick={() => setEditOpen(true)}
              >
                Edit
              </Button>
            )}

            {isAdmin && (
              <Button
                startIcon={<DeleteIcon />}
                color="error"
                onClick={() => setDeleteOpen(true)}
              >
                Delete
              </Button>
            )}
          </Box>
        </CardActions>
      </Card>

      <BookDialog
        book={book}
        open={editOpen}
        onClose={() => setEditOpen(false)}
      />

      <DeleteBookDialog
        book={book}
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
      />
    </>
  );
};

export default BookCard;