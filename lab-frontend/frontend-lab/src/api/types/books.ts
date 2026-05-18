export interface Book {
  id: number;

  createdAt: string;
  updatedAt: string;

  name: string;

  category: string;

  state: string;

  availableCopies: number;

  authorId: number;

  authorName: string;
}

export interface CreateBookDto {
  name: string;

  category: string;

  state: string;

  availableCopies: number;

  authorId: number;
}