
export interface PagedResult<T> {
  success: boolean;
  data: T;
  totalRecords : number;
  pageNumber : number;
  pageSize : number;  
}

