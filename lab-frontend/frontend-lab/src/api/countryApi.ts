import axiosInstance from '../axios/axios.ts';
import type { Country } from './types/country.ts';

const countryApi = {

  findAll: async () => {
    return await axiosInstance.get<Country[]>('/countries');
  },

  findById: async (id: string) => {
    return await axiosInstance.get<Country>(`/countries/${id}`);
  },

  add: async (data: Country) => {
    return await axiosInstance.post<Country>('/countries/add', data);
  },

  edit: async (id: string, data: Country) => {
    return await axiosInstance.put<Country>(`/countries/${id}/edit`, data);
  },

  delete: async (id: string) => {
    return await axiosInstance.delete<Country>(`/countries/${id}/delete`);
  }
};

export default countryApi;