import axiosInstance from '../axios/axios.ts';
import type { Author } from './types/author.ts';

export interface CreateAuthorDto {
  name: string;
  surname: string;
  countryId: number;
}

const authorApi = {
  findAll: async () => {
    return await axiosInstance.get<Author[]>('/authors');
  },

  findById: async (id: string) => {
    return await axiosInstance.get<Author>(`/authors/${id}`);
  },

  add: async (data: CreateAuthorDto) => {
    return await axiosInstance.post<Author>('/authors/add', data);
  },

  edit: async (id: string, data: CreateAuthorDto) => {
  return await axiosInstance.put<Author>(`/authors/${id}/edit`, data);
},

  delete: async (id: string) => {
    return await axiosInstance.delete(`/authors/${id}/delete`);
  }
};

export default authorApi;