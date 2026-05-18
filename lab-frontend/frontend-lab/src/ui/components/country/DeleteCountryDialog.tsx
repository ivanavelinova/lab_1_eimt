import type { Country } from '../../../api/types/country.ts';

import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle
} from '@mui/material';

import useCountries from '../../../hooks/useCountries.ts';

interface DeleteCountryDialogProps {
  country: Country | null;
  open: boolean;
  onClose: () => void;
}

const DeleteCountryDialog = ({
  country,
  open,
  onClose
}: DeleteCountryDialogProps) => {

  const { onDelete } = useCountries();

  const handleClose = () => {
    (document.activeElement as HTMLElement)?.blur();
    onClose();
  };

  const handleSubmit = async () => {
    if (!country) return;

    await onDelete(country.id);
    handleClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} disableRestoreFocus>

      <DialogTitle>Delete Country</DialogTitle>

      <DialogContent>
        <DialogContentText>
          Are you sure you want to delete{' '}
          <strong>{country?.name ?? 'this country'}</strong>?
        </DialogContentText>
      </DialogContent>

      <DialogActions>
        <Button onClick={handleClose}>Cancel</Button>
        <Button onClick={handleSubmit} color="error" variant="contained">
          Delete
        </Button>
      </DialogActions>

    </Dialog>
  );
};

export default DeleteCountryDialog;