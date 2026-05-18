import './App.css';

import {
  BrowserRouter,
  Route,
  Routes,
  Outlet
} from 'react-router';

import Layout from './ui/components/layout/Layout/Layout.tsx';

import HomePage
from './ui/pages/home/HomePage.tsx';

/* AUTH */
import RegisterPage
from './ui/pages/auth/RegisterPage/RegisterPage.tsx';

import LoginPage
from './ui/pages/auth/LoginPage/LoginPage.tsx';

/* ROUTE GUARD */
import ProtectedRoute
from './ui/components/routing/ProtectedRoute.tsx';

/* PROVIDERS */
import BooksProvider
from './providers/booksProvider.tsx';

import AuthorsProvider
from './providers/authorsProvider.tsx';

import CountriesProvider
from './providers/countriesProvider.tsx';

/* PAGES */
import BooksPage
from './ui/pages/book/BookPage.tsx';

import BookDetailsPage
from './ui/pages/book/BookDetailPage.tsx';

import AuthorsPage
from './ui/pages/author/AuthorPage.tsx';

import AuthorDetailsPage
from './ui/pages/author/AuthorDetailsPage.tsx';

import CountriesPage
from './ui/pages/country/CountryPage.tsx';

import CountryDetailsPage
from './ui/pages/country/CountryDetailsPage.tsx';

function App() {
  return (
    <AuthorsProvider>
      <BooksProvider>
        <CountriesProvider>

          <BrowserRouter>
            <Routes>

              <Route path="/register" element={<RegisterPage />} />
              <Route path="/login" element={<LoginPage />} />

              <Route path="/" element={<Layout />}>
                <Route index element={<HomePage />} />

                <Route element={<ProtectedRoute />}>

                  <Route path="books" element={<BooksPage />} />
                  <Route path="books/:id" element={<BookDetailsPage />} />

                  <Route path="authors" element={<AuthorsPage />} />
                  <Route path="authors/:id" element={<AuthorDetailsPage />} />

                  <Route path="countries" element={<CountriesPage />} />
                  <Route path="countries/:id" element={<CountryDetailsPage />} />

                </Route>
              </Route>

            </Routes>
          </BrowserRouter>

        </CountriesProvider>
      </BooksProvider>
    </AuthorsProvider>
  );
}


export default App;