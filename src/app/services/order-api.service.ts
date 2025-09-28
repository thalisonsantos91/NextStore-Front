import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Order } from '../models/order.model';
import { ApiResponse } from '../models/api-response.model';

@Injectable({
  providedIn: 'root'
})
export class OrderApiService {
  private readonly apiUrl = 'http://localhost:8084/api/order';

  constructor(private http: HttpClient) { }

  //Falta criar o metódo de GetOrderById


  /**
* Busca todos os pedidos.
* @returns Um Observable com todos os pedidos ativos e inativos.
*/
  GetOrders(
    name?: string,
    price?: string,
    pageNumber: number = 1,
    pageSize: number = 10
  ): Observable<ApiResponse<Order[]>> {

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

    return this.http.get<ApiResponse<Order[]>>(
      `${this.apiUrl}/GetOrders`,
      { params }
    );
  }

  CreateOrder(Order: Order): Observable<ApiResponse<Order>> {
    return this.http.post<ApiResponse<Order>>(
      `${this.apiUrl}/CreateOrder`,
      Order
    );
  }

  UpdateOrder(Order: Order): Observable<ApiResponse<Order>> {
    return this.http.put<ApiResponse<Order>>(
      `${this.apiUrl}/UpdateOrder/${Order.id}`,
      Order
    );
  }

  UpdateStatusOrder(Order: Order): Observable<ApiResponse<Order>> {
    return this.http.put<ApiResponse<Order>>(
      `${this.apiUrl}/UpdateStatusOrder/${Order.id}`,
      Order
    );
  }

  DeleteOrder(id: string): Observable<ApiResponse<null>> {
    return this.http.delete<ApiResponse<null>>(
      `${this.apiUrl}/DeleteOrder/${id}`
    );
  }
}
