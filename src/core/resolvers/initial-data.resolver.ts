import { inject } from '@angular/core';
import { ResolveFn, Router } from '@angular/router';
import { ProductApiService } from '../../products/service/product-api.service';
import { EMPTY, catchError } from 'rxjs';

export const initialDataResolver: ResolveFn<any> = (route, state) => {
  const  products = inject(ProductApiService);
  const router = inject(Router);
 
  return products.SearchByHighlights().pipe(
    catchError((err) => {
      return EMPTY; 
    })
  );
};