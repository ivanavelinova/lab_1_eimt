import './CountryPage.css';

import useCountries from '../../../hooks/useCountries.ts';

import {
  Box,
  Button,
  CircularProgress
}
from '@mui/material';

import CountryGrid
from '../../components/country/CountryGrid.tsx';

import { useState } from 'react';

import CountryDialog
from '../../components/country/CountryDialog.tsx';

import useAuth from '../../../hooks/useAuth.ts';

const CountriesPage = () => {

  const { user } = useAuth();

  const isAdmin =
    user?.roles.includes(
      'ROLE_ADMINISTRATOR'
    ) ?? false;

  const {
    countries,
    loading
  } = useCountries();

  const [
    addCountryDialogOpen,
    setAddCountryDialogOpen
  ] = useState<boolean>(false);

  return (

    <Box className='countries-box'>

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
                  setAddCountryDialogOpen(true)
                }
              >
                Add Country
              </Button>

            </Box>

          )}

          <CountryGrid countries={countries} />

          <CountryDialog
            open={addCountryDialogOpen}
            onClose={() =>
              setAddCountryDialogOpen(false)
            }
          />

        </>

      )}

    </Box>
  );
};

export default CountriesPage;