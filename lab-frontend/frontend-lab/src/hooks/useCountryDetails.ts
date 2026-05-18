import {
  useCallback,
  useEffect,
  useState
}
from 'react';

import countryApi from '../api/countryApi.ts';

import type { Country } from '../api/types/country.ts';

const useCountryDetails = (id?: string) => {

  const [countryDetails, setCountryDetails] =
    useState<Country | null>(null);

  const [loading, setLoading] =
    useState<boolean>(false);

  const fetch = useCallback(async () => {

    if (!id) {
      return;
    }

    setLoading(true);

    try {

      const response =
        await countryApi.findById(id);

      setCountryDetails(response.data);

    } catch (err) {

      console.error(err);

    } finally {

      setLoading(false);

    }

  }, [id]);

  useEffect(() => {
    void fetch();
  }, [fetch]);

  return {
    countryDetails,
    loading
  };
};

export default useCountryDetails;