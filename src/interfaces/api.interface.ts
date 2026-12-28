export interface Pagination {
  currentPage: number;
  limit: number;
  total: number;
  numberOfPages: number;
  nextPage?: number;
}

export interface GetOneResponse<T> {
  success: boolean;
  message: string;
  data: {
    [key: string]: T;
  };
}

export interface GetAllResponse<T> {
  success: boolean;
  message: string;
  data: {
    [key: string]: T[];
  };
  meta: {
    pagination: Pagination;
    [key: string]: unknown;
  };
}