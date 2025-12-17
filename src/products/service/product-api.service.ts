import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from '../model/product.model';
import { ApiResponse } from '../../app/models/api-response.model';
import { PagedResult } from '../../app/models/api-response-pagedresult.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})

export class ProductApiService {
  private readonly apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) { }

  //Falta criar o metódo de GetProductById


  /**
  * Busca todos os produtos com destaque para a tela do home.
  * @returns Um Observable com todos os produtos em destaque.
  */
  public SearchByHighlights(): Observable<ApiResponse<Product[]>> {
    return this.http.get<ApiResponse<Product[]>>(`${this.apiUrl}/product/SearchByHighlights`);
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
      .set('PageSize', pageSize.toString());
      
    if (name) {
      params = params.set('Name', name);
    }
    if (price) {
      params = params.set('Price', price);
    }

    return this.http.get<PagedResult<Product[]>>(
      `${this.apiUrl}/product/GetProducts`,
      { params }
    );
  }

  updateProduct(product: Product): Observable<ApiResponse<Product>> {
    return this.http.put<ApiResponse<Product>>(
      `${this.apiUrl}/product/UpdateProduct/${product.id}`,
      product
    );
  }

  createProduct(product: Product): Observable<ApiResponse<Product>> {
    return this.http.post<ApiResponse<Product>>(
      `${this.apiUrl}/product/CreateProduct`,
      product
    );
  }

  deleteProduct(id: string): Observable<ApiResponse<null>> {
    return this.http.delete<ApiResponse<null>>(
      `${this.apiUrl}/product/DeleteProduct/${id}`
    );
  }

  SearchOrderedQuery(
    optionOrder: string
  ): Observable<PagedResult<Product[]>> {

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
      return this.http.get<PagedResult<Product[]>>(
        `${this.apiUrl}/product/SearchOrdered`
      );
      
    }
    const params = new HttpParams().set(orderParamValue, 'true'); 

    return this.http.get<PagedResult<Product[]>>(
      `${this.apiUrl}/product/SearchOrdered`,
      { params: params }
    );
  }
}
