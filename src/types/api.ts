export interface ApiResponse<T> {
  data: T;
  error?: string;
}

export interface Paginated<T> {
  items: T[];
  page: number;
  pageSize: number;
  total: number;
}
