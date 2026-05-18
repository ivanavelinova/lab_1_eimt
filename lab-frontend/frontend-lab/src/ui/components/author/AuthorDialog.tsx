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
  TextField
} from '@mui/material';

import { useEffect, useState } from 'react';
import type React from 'react';

import useAuthors from '../../../hooks/useAuthors.ts';
import useCountries from '../../../hooks/useCountries.ts';

import type { Author, CreateAuthorDto } from '../../../api/types/author.ts';

interface FormData {
  name: string;
  surname: string;
  countryId: string;
}

const emptyFormData: FormData = {
  name: '',
  surname: '',
  countryId: ''
};

interface Props {
  open: boolean;
  onClose: () => void;
  author?: Author;
}

const AuthorDialog = ({ open, onClose, author }: Props) => {
  const { countries } = useCountries();
  const { onAdd, onEdit } = useAuthors();

  const isEdit = !!author;
  const safeCountries = countries ?? [];

  const [formData, setFormData] = useState<FormData>(emptyFormData);

  useEffect(() => {
    // ❗ backend does NOT give countryId → so we cannot prefill it
    if (author) {
      setFormData({
        name: author.name,
        surname: author.surname,
        countryId: ''
      });
    } else {
      setFormData(emptyFormData);
    }
  }, [author]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | SelectChangeEvent
  ) => {
    const { name, value } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async () => {
    const payload: CreateAuthorDto = {
      name: formData.name,
      surname: formData.surname,
      countryId: Number(formData.countryId)
    };

    if (isEdit && author) {
      await onEdit(author.id, payload);
    } else {
      await onAdd(payload);
    }

    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>
        {isEdit ? 'Edit Author' : 'Add Author'}
      </DialogTitle>

      <DialogContent>
        <TextField
          margin="dense"
          label="Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          fullWidth
        />

        <TextField
          margin="dense"
          label="Surname"
          name="surname"
          value={formData.surname}
          onChange={handleChange}
          fullWidth
        />

        <FormControl fullWidth margin="dense">
          <InputLabel>Country</InputLabel>

          <Select
            name="countryId"
            value={formData.countryId}
            onChange={handleChange}
          >
            {safeCountries.map(c => (
              <MenuItem key={c.id} value={c.id}>
                {c.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleSubmit} variant="contained">
          {isEdit ? 'Edit' : 'Add'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AuthorDialog;