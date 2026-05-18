import './BookDetailPage.css';

import useBookDetails
from '../../../hooks/useBookDetails.ts';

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

import {
  ArrowBack
}
from '@mui/icons-material';

import {
  Link,
  useNavigate,
  useParams
}
from 'react-router';

const BookDetailsPage = () => {

  const navigate = useNavigate();

  const { id } = useParams();

  const {
    bookDetails
  } = useBookDetails(id);

  if (!bookDetails) {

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
          to='/books'
          style={{
            textDecoration: 'none',
            color: 'inherit'
          }}
        >
          Books
        </Link>

        <Typography color='text.primary'>
          {bookDetails.name}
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

          <Grid size={{ xs: 12, md: 12 }}>

            <Typography
              variant='h3'
              gutterBottom
            >
              {bookDetails.name}
            </Typography>

            <Typography
              variant='h5'
              sx={{ mb: 2 }}
            >
              Category:
              {' '}
              {bookDetails.category}
            </Typography>

            <Typography
              variant='h6'
              sx={{ mb: 2 }}
            >
              Available Copies:
              {' '}
              {bookDetails.availableCopies}
            </Typography>

          <Typography variant='h5' sx={{ mb: 2 }}>
  Author: {bookDetails.authorName}
</Typography>

            <Typography
              variant='body1'
              sx={{ mb: 2 }}
            >
              State:
              {' '}
              {bookDetails.state}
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
                navigate('/books')
              }
            >
              Back to Books
            </Button>

          </Grid>

        </Grid>

      </Paper>

    </Box>
  );
};

export default BookDetailsPage;