import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  type SelectChangeEvent,
  TextField,
  CircularProgress,
  Box
} from '@mui/material';

import { useState, useEffect } from 'react';
import type React from 'react';

import useBooks from '../../../hooks/useBooks.ts';
import useAuthors from '../../../hooks/useAuthors.ts';

import type {
  Book,
  CreateBookDto
} from '../../../api/types/books.ts';

interface FormData {
  name: string;
  category: string;
  authorId: string;
  state: string;
  availableCopies: string;
}

const emptyFormData: FormData = {
  name: '',
  category: '',
  authorId: '',
  state: '',
  availableCopies: ''
};

const BookDialog = ({
  open,
  onClose,
  book
}: {
  open: boolean;
  onClose: () => void;
  book?: Book;
}) => {

  const { authors } = useAuthors();
  const { onAdd, onEdit } = useBooks();

  const isEdit = !!book;

  const safeAuthors = authors ?? [];

  const [formData, setFormData] =
    useState<FormData>(emptyFormData);

  useEffect(() => {

    if (book) {

      setFormData({
        name: book.name ?? '',
        category: book.category ?? '',
        authorId: book.authorId?.toString() ?? '',
        state: book.state ?? '',
        availableCopies:
          book.availableCopies?.toString() ?? ''
      });

    } else {

      setFormData(emptyFormData);

    }

  }, [book]);

  const handleChange = (
    event:
      React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement
      > | SelectChangeEvent
  ) => {

    const { name, value } = event.target;

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

  };

  const handleSubmit = async () => {

    const payload: CreateBookDto = {
      name: formData.name.trim(),
      category: formData.category,
      state: formData.state,
      availableCopies: Number(formData.availableCopies),
      authorId: Number(formData.authorId)
    };

    if (isEdit && book) {

      await onEdit(book.id, payload);

    } else {

      await onAdd(payload);

    }

    onClose();

  };

  return (

    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth='sm'
    >

      <DialogTitle>
        {isEdit ? 'Edit Book' : 'Add Book'}
      </DialogTitle>

      <DialogContent>

        {!safeAuthors.length ? (

          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              p: 2
            }}
          >
            <CircularProgress />
          </Box>

        ) : (

          <>

            <TextField
              margin='dense'
              label='Name'
              name='name'
              value={formData.name}
              onChange={handleChange}
              fullWidth
            />

            <FormControl
              margin='dense'
              fullWidth
            >

              <InputLabel>
                Category
              </InputLabel>

              <Select
                name='category'
                value={formData.category}
                onChange={handleChange}
                label='Category'
              >

                <MenuItem value='NOVEL'>
                  NOVEL
                </MenuItem>

                <MenuItem value='THRILER'>
                  THRILER
                </MenuItem>

                <MenuItem value='HISTORY'>
                  HISTORY
                </MenuItem>

                <MenuItem value='FANTASY'>
                  FANTASY
                </MenuItem>

                <MenuItem value='BIOGRAPHY'>
                  BIOGRAPHY
                </MenuItem>

                <MenuItem value='CLASSICS'>
                  CLASSICS
                </MenuItem>

                <MenuItem value='DRAMA'>
                  DRAMA
                </MenuItem>

              </Select>

            </FormControl>

            <FormControl
              margin='dense'
              fullWidth
            >

              <InputLabel>
                Author
              </InputLabel>

              <Select
                name='authorId'
                value={formData.authorId}
                onChange={handleChange}
                label='Author'
              >

                {safeAuthors.map(author => (

                  <MenuItem
                    key={author.id}
                    value={author.id}
                  >
                    {author.name}
                    {' '}
                    {author.surname}
                  </MenuItem>

                ))}

              </Select>

            </FormControl>

            <FormControl
              margin='dense'
              fullWidth
            >

              <InputLabel>
                State
              </InputLabel>

              <Select
                name='state'
                value={formData.state}
                onChange={handleChange}
                label='State'
              >

                <MenuItem value='GOOD'>
                  GOOD
                </MenuItem>

                <MenuItem value='BAD'>
                  BAD
                </MenuItem>

               

              </Select>

            </FormControl>

            <TextField
              margin='dense'
              label='Available Copies'
              name='availableCopies'
              value={formData.availableCopies}
              onChange={handleChange}
              type='number'
              fullWidth
            />

          </>

        )}

      </DialogContent>

      <DialogActions>

        <Button onClick={onClose}>
          Cancel
        </Button>

        <Button
          onClick={handleSubmit}
          variant='contained'
        >
          {isEdit ? 'Edit' : 'Add'}
        </Button>

      </DialogActions>

    </Dialog>

  );
};

export default BookDialog;