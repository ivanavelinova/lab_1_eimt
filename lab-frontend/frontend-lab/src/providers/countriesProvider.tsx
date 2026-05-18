import {
  useCallback,
  useEffect,
  useMemo,
  useState
}
from 'react';

import * as React from 'react';

import countryApi from '../api/countryApi.ts';

import type { Country } from '../api/types/country.ts';

import CountriesContext from '../contexts/countryContext.ts';

const CountriesProvider = (
  { children }: { children: React.ReactNode }
) => {

  const [countries, setCountries] =
    useState<Country[]>([]);

  const [loading, setLoading] =
    useState<boolean>(true);

  const fetch = useCallback(async () => {

    setLoading(true);

    try {

      const response =
        await countryApi.findAll();

      setCountries(response.data);

    } catch (err) {

      console.error(err);

    } finally {

      setLoading(false);

    }

  }, []);

  const onAdd = useCallback(
    async (data: Country) => {

      try {

        await countryApi.add(data);

        await fetch();

      } catch (err) {

        console.error(err);
      }

    },
    [fetch]
  );

  const onEdit = useCallback(
    async (id: number, data: Country) => {

      try {

        await countryApi.edit(
          id.toString(),
          data
        );

        await fetch();

      } catch (err) {

        console.error(err);
      }

    },
    [fetch]
  );

  const onDelete = useCallback(
    async (id: number) => {

      try {

        await countryApi.delete(
          id.toString()
        );

        await fetch();

      } catch (err) {

        console.error(err);
      }

    },
    [fetch]
  );

  useEffect(() => {
    void fetch();
  }, [fetch]);

  const value = useMemo(
    () => ({
      countries,
      loading,
      onAdd,
      onEdit,
      onDelete
    }),
    [
      countries,
      loading,
      onAdd,
      onEdit,
      onDelete
    ]
  );

  return (
    <CountriesContext.Provider value={value}>
      {children}
    </CountriesContext.Provider>
  );
};

export default CountriesProvider;