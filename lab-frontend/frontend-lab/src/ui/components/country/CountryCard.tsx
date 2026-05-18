import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  Typography
}
from '@mui/material';

import InfoIcon from '@mui/icons-material/Info';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

import type { Country } from '../../../api/types/country.ts';

import { useNavigate } from 'react-router';

import { useState } from 'react';

import CountryDialog
from './CountryDialog.tsx';

import DeleteCountryDialog
from './DeleteCountryDialog.tsx';

import useAuth from '../../../hooks/useAuth.ts';

interface CountryCardProps {

  country: Country;
}

const CountryCard = (
  { country }: CountryCardProps
) => {

  const { user } = useAuth();

  const isAdmin =
    user?.roles.includes(
      'ROLE_ADMINISTRATOR'
    ) ?? false;

  const navigate = useNavigate();

  const [
    editCountryDialogOpen,
    setEditCountryDialogOpen
  ] = useState<boolean>(false);

  const [
    deleteCountryDialogOpen,
    setDeleteCountryDialogOpen
  ] = useState<boolean>(false);

  return (
    <>

      <Card
        sx={{
          maxWidth: 300,
          height: '100%',
          display: 'flex',
          flexDirection: 'column'
        }}
      >

        <CardContent>

          <Typography variant='h5'>
            {country.name}
          </Typography>

          <Typography variant='body1'>
            Continent:
            {' '}
            {country.continent}
          </Typography>

        </CardContent>

        <CardActions
          sx={{
            justifyContent: 'space-between'
          }}
        >

          <Button
            startIcon={<InfoIcon />}
            onClick={() =>
              navigate(`/countries/${country.id}`)
            }
          >
            Info
          </Button>

          <Box>

            {isAdmin && (

              <Button
                startIcon={<EditIcon />}
                color='warning'
                onClick={() =>
                  setEditCountryDialogOpen(true)
                }
              >
                Edit
              </Button>

            )}

            {isAdmin && (

              <Button
                startIcon={<DeleteIcon />}
                color='error'
                onClick={() =>
                  setDeleteCountryDialogOpen(true)
                }
              >
                Delete
              </Button>

            )}

          </Box>

        </CardActions>

      </Card>

      <CountryDialog
        country={country}
        open={editCountryDialogOpen}
        onClose={() =>
          setEditCountryDialogOpen(false)
        }
      />

      <DeleteCountryDialog
        country={country}
        open={deleteCountryDialogOpen}
        onClose={() =>
          setDeleteCountryDialogOpen(false)
        }
      />

    </>
  );
};

export default CountryCard;