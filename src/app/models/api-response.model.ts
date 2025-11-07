
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message: string;
  messages: string[]
  errors?: string[];
}

