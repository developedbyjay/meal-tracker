type PaginatedResult<T> = {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
};

type ValueLabel = {
  value: string | number;
  label: string;
};

export { type PaginatedResult, type ValueLabel };
