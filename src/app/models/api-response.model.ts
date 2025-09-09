import { Product } from './product.model';

export interface ApiResponse<T> {
  success: boolean;
  data: T;  
  // message?: string;
  // errors?: string[];
}