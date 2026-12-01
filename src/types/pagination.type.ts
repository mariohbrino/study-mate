export type PaginationResponse<T = unknown> = {
  data: T[];
  previousPage: number | null;
  nextPage: number | null;
  total: number;
  totalPages: number;
};
