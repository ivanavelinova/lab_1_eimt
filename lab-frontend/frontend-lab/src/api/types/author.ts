export type Country = {
  id: number;
  name: string;
  continent: string;
};

export type Author = {
  id: number;
  name: string;
  surname: string;
  countryName: string;
};

export type CreateAuthorDto = {
  name: string;
  surname: string;
  countryId: number;
};