export interface ApiResponse<T> {
  success: boolean;
  message: string | null;
  meta?: {
    page: number;
    limit: number;
    total: number;
  } | null;
  data: T;
}
