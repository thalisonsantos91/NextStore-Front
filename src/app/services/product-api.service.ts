import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from '../models/product.model';
import { ApiResponse } from '../models/api-response.model';
import { PagedResult } from '../models/api-response-pagedresult.model';

@Injectable({
  providedIn: 'root'
})
export class ProductApiService {
  private readonly apiUrl = 'http://localhost:8084/api/product';

  constructor(private http: HttpClient) { }

  //Falta criar o metódo de GetProductById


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
  ): Observable<PagedResult<Product[]>> {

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

    return this.http.get<PagedResult<Product[]>>(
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

  SearchOrderedQuery(
    optionOrder: string
  ): Observable<ApiResponse<Product[]>> {

    let orderParamValue: string;

    switch (optionOrder) {
      case '1':
        orderParamValue = 'availability';
        break;
      case '2':
        orderParamValue = 'highestPrice';
        break;
      case '3':
        orderParamValue = 'lowestPrice';
        break;
      case '4':
        orderParamValue = 'featuredProducts';
        break;
      default:
        orderParamValue = '';
        break;
    }
       
    if (orderParamValue === '') {
      return this.http.get<ApiResponse<Product[]>>(
        `${this.apiUrl}/SearchOrdered`
      );
      
    }
    const params = new HttpParams().set(orderParamValue, 'true'); 

    return this.http.get<ApiResponse<Product[]>>(
      `${this.apiUrl}/SearchOrdered`,
      { params: params }
    );
  }
}
