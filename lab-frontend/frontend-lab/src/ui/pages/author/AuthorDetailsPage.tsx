import './AuthorDetailsPage.css';

import useAuthorDetails from '../../../hooks/useAuthorDetails.ts';

import {
  Box,
  Breadcrumbs,
  Button,
  Chip,
  CircularProgress,
  Grid,
  Paper,
  Typography
} from '@mui/material';

import {
  ArrowBack,
  Public
} from '@mui/icons-material';

import {
  Link,
  useNavigate,
  useParams
} from 'react-router';

const AuthorDetailsPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const { authorDetails } = useAuthorDetails(id);

  // ✅ SAFE LOADING STATE
  if (!authorDetails) {
    return (
      <Box className='progress-box'>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      <Breadcrumbs aria-label='breadcrumb' sx={{ mb: 3 }}>
        <Link
          to='/authors'
          style={{
            textDecoration: 'none',
            color: 'inherit'
          }}
        >
          Authors
        </Link>

        <Typography color='text.primary'>
          {authorDetails.name} {authorDetails.surname}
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
            <Typography variant='h3' gutterBottom>
              {authorDetails.name} {authorDetails.surname}
            </Typography>

            {/* ✅ FIX: backend only gives countryName */}
            <Chip
              icon={<Public />}
              label={authorDetails.countryName ?? 'N/A'}
              color='primary'
              sx={{ mb: 3 }}
            />

            {/* ❌ continent DOES NOT exist in backend */}
            <Typography variant='h6' sx={{ mb: 2 }}>
              Continent: N/A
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
              onClick={() => navigate('/authors')}
            >
              Back to Authors
            </Button>
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
};

export default AuthorDetailsPage;