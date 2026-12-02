export default interface Book {
  id: string;
  libraryId: string;
  title: string;
  isbn: string;
  publisher: string;
  publicationYear: number;
  description: string;
  cover_url: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface MostBorrowedBook {
  book_id: string;
  title: string;
  cover_url: string | null;
  total_copies: number;
  total_loans: number;
}
