import './CountryDetailsPage.css';

import useCountryDetails
from '../../../hooks/useCountryDetails.ts';

import {
  Box,
  Breadcrumbs,
  Button,
  CircularProgress,
  Grid,
  Paper,
  Typography
}
from '@mui/material';

import { ArrowBack }
from '@mui/icons-material';

import {
  Link,
  useNavigate,
  useParams
}
from 'react-router';

const CountryDetailsPage = () => {

  const navigate = useNavigate();

  const { id } = useParams();

  const {
    countryDetails
  } = useCountryDetails(id);

  if (!countryDetails) {

    return (

      <Box className='progress-box'>
        <CircularProgress />
      </Box>

    );
  }

  return (

    <Box>

      <Breadcrumbs
        aria-label='breadcrumb'
        sx={{ mb: 3 }}
      >

        <Link
          to='/countries'
          style={{
            textDecoration: 'none',
            color: 'inherit'
          }}
        >
          Countries
        </Link>

        <Typography color='text.primary'>
          {countryDetails.name}
        </Typography>

      </Breadcrumbs>

      <Paper
        elevation={2}
        sx={{
          p: 4,
          borderRadius: 4
        }}
      >

        <Grid container spacing={4}>

          <Grid size={{ xs: 12 }}>

            <Typography
              variant='h3'
              gutterBottom
            >
              {countryDetails.name}
            </Typography>

            <Typography
              variant='h5'
              sx={{ mb: 3 }}
            >
              Continent:
              {' '}
              {countryDetails.continent}
            </Typography>

          </Grid>

          <Grid
            size={12}
            sx={{
              display: 'flex',
              justifyContent: 'flex-end'
            }}
          >

            <Button
              variant='outlined'
              startIcon={<ArrowBack />}
              onClick={() =>
                navigate('/countries')
              }
            >
              Back to Countries
            </Button>

          </Grid>

        </Grid>

      </Paper>

    </Box>
  );
};

export default CountryDetailsPage;