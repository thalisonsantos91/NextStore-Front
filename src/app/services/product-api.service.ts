import { Injectable } from '@angular/core';
import { HttpClient, HttpParams  } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from '../models/product.model'; 
import { ApiResponse } from '../models/api-response.model';


@Injectable({
  providedIn: 'root'
})
export class ProductApiService {
  private readonly apiUrl = 'http://localhost:8084/api/product';

  constructor(private http: HttpClient) { }

   /**
   * Busca um produto pelo ID.
   * @param id O ID do produto.
   * @returns Um Observable com um único produto.
   */
  //  public getProduct(id: string): Observable<Product> {
  //   const url = `${this.apiUrl}/GetProduct/${id}`;
  //   return this.http.get<Product>(url);
  // }


   /**
   * Busca todos os produtos.
   * @returns Um Observable com todos os usuários.
   */
   public getProducts(name: string = '', price: number | null = null, pageNumber: number = 1, pageSize: number = 10): Observable<ApiResponse<Product[]>> {
    let params = new HttpParams()
    .set('Name', "") 
    .set('Price', "")              
    .set('PageNumber', pageNumber.toString())
    .set('PageSize', pageSize.toString())
    .set('_t', new Date().getTime().toString());

    return this.http.get<ApiResponse<Product[]>>(`${this.apiUrl}/GetProducts`, { params });
  } 

  
  // getProductss(
  //   pageNumber: number = 1,
  //   pageSize: number = 10
  // ): Observable<ApiResponse<Product[]>> {
    
  //   let params = new HttpParams()
  //     .set('PageNumber', pageNumber)
  //     .set('PageSize', pageSize)
  //     .set('_t', Date.now());

  //   return this.http.get<ApiResponse<Product[]>>(
  //     `${this.apiUrl}/GetProducts`,
  //     { params }
  //   );
  // }
}
