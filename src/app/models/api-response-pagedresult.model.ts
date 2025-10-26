
export interface PagedResult<T> {
  success: boolean;
  mensage: string;
  data: T;
  totalRecords : number;
  pageNumber : number;
  pageSize : number;  
}

