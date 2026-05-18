import { createContext } from 'react';
import type { Author, CreateAuthorDto } from '../api/types/author';

export interface AuthorsContextType {
  authors: Author[];
  loading: boolean;

  onAdd: (data: CreateAuthorDto) => Promise<void>;
  onEdit: (id: number, data: CreateAuthorDto) => Promise<void>;
  onDelete: (id: number) => Promise<void>;
}

const AuthorsContext = createContext<AuthorsContextType>({
  authors: [],
  loading: false,
  onAdd: async () => {},
  onEdit: async () => {},
  onDelete: async () => {}
});

export default AuthorsContext;