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

import type { Author } from '../../../api/types/author.ts';

import { useNavigate } from 'react-router';
import { useState } from 'react';

import AuthorDialog from './AuthorDialog.tsx';
import DeleteAuthorDialog from './DeleteAuthorDialog.tsx';
import useAuth from '../../../hooks/useAuth.ts';

interface AuthorCardProps {
  author: Author;
}

const AuthorCard = ({ author }: AuthorCardProps) => {
  const { user } = useAuth();

  const isAdmin =
    user?.roles?.includes('ROLE_ADMINISTRATOR') ?? false;

  const navigate = useNavigate();

  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  return (
    <>
      <Card sx={{ maxWidth: 300, height: '100%', display: 'flex', flexDirection: 'column' }}>
        <CardContent>
          <Typography variant="h5">
            {author.name} {author.surname}
          </Typography>

          {/* backend provides ONLY countryName */}
          <Typography variant="body1">
            Country: {author.countryName ?? 'N/A'}
          </Typography>
        </CardContent>

        <CardActions sx={{ justifyContent: 'space-between' }}>
          <Button
            startIcon={<InfoIcon />}
            onClick={() => navigate(`/authors/${author.id}`)}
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

      <AuthorDialog
        author={author}
        open={editOpen}
        onClose={() => setEditOpen(false)}
      />

      <DeleteAuthorDialog
        author={author}
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
      />
    </>
  );
};

export default AuthorCard;