import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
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
  * Busca todos os produtos com destaque para a tela do home.
  * @returns Um Observable com todos os produtos em destaque.
  */
  public SearchByHighlights(): Observable<ApiResponse<Product[]>> {
    return this.http.get<ApiResponse<Product[]>>(`${this.apiUrl}/SearchByHighlights`);
  }

  /**
* Busca todos os produtos.
* @returns Um Observable com todos os produtos ativos e inativos.
*/
  getProducts(
    name?: string,
    price?: string,
    pageNumber: number = 1,
    pageSize: number = 10
  ): Observable<ApiResponse<Product[]>> {

    let params = new HttpParams()
      .set('PageNumber', pageNumber.toString())
      .set('PageSize', pageSize.toString())
      .set('_t', new Date().getTime().toString());

    if (name) {
      params = params.set('Name', name);
    }
    if (price) {
      params = params.set('Price', price);
    }
    
    return this.http.get<ApiResponse<Product[]>>(
      `${this.apiUrl}/GetProducts`,
      { params }
    );
  }

  updateProduct(product: Product): Observable<ApiResponse<Product>> {
    return this.http.put<ApiResponse<Product>>(
      `${this.apiUrl}/UpdateProduct/${product.id}`,
      product
    );
  } 

  createProduct(product: Product): Observable<ApiResponse<Product>> {
    return this.http.post<ApiResponse<Product>>(
      `${this.apiUrl}/CreateProduct`,
      product
    );
  }

  deleteProduct(id: string): Observable<ApiResponse<null>> {
    return this.http.delete<ApiResponse<null>>(
      `${this.apiUrl}/DeleteProduct/${id}`
    );
  }
}
