import type { Book } from '../../../api/types/books.ts';

import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle
} from '@mui/material';

import useBooks from '../../../hooks/useBooks.ts';

const DeleteBookDialog = ({
  book,
  open,
  onClose
}: {
  book: Book | null;
  open: boolean;
  onClose: () => void;
}) => {

  const { onDelete } = useBooks();

  const handleClose = () => {
    // FIX for MUI focus + aria-hidden warning
    (document.activeElement as HTMLElement)?.blur();
    onClose();
  };

  const handleSubmit = async () => {
    if (!book) return;

    await onDelete(book.id);
    handleClose();
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      disableRestoreFocus
    >

      <DialogTitle>Delete Book</DialogTitle>

      <DialogContent>
        <DialogContentText>
          Are you sure you want to delete{' '}
          <b>{book?.name ?? 'this book'}</b>?
        </DialogContentText>
      </DialogContent>

      <DialogActions>
        <Button onClick={handleClose}>
          Cancel
        </Button>

        <Button
          onClick={handleSubmit}
          color="error"
          variant="contained"
        >
          Delete
        </Button>
      </DialogActions>

    </Dialog>
  );
};

export default DeleteBookDialog;