import { useContext } from 'react';

import CountriesContext,
{
  type CountriesContextType
}
from '../contexts/countryContext.ts';

const useCountries = () =>
  useContext<CountriesContextType>(CountriesContext);

export default useCountries;