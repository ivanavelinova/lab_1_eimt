import axiosInstance from '../axios/axios.ts';
import type { Book, CreateBookDto } from './types/books.ts';

const bookApi = {
  findAll: async () => {
    return await axiosInstance.get<Book[]>('/books');
  },

  findById: async (id: string) => {
    return await axiosInstance.get<Book>(`/books/${id}`);
  },

 add: async (data: CreateBookDto) => {
  return await axiosInstance.post('/books/add', data);
},

edit: async (id: string, data: CreateBookDto) => {
  return await axiosInstance.put(`/books/${id}/edit`, data);
},

  delete: async (id: string) => {
    return await axiosInstance.delete(`/books/${id}/delete`);
  }
};

export default bookApi;