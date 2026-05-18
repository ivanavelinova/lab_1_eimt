import { createContext } from 'react';
import type { Country } from '../api/types/country.ts';

export interface CountriesContextType {

  countries: Country[];

  loading: boolean;

  onAdd: (data: Country) => Promise<void>;

  onEdit: (id: number, data: Country) => Promise<void>;

  onDelete: (id: number) => Promise<void>;
}

const CountriesContext = createContext<CountriesContextType>(
  {} as CountriesContextType
);

export default CountriesContext;