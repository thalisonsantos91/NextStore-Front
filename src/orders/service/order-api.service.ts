import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Order } from '../model/order.model';
import { ApiResponse } from '../../app/models/api-response.model';
import { PagedResult } from '../../app/models/api-response-pagedresult.model';
import { OrderSideCart } from '../../side-cart/model/OrderSideCart.model';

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
  getOrders(
    orderDate?: string,
    totalValue?: string,
    orderStatus?: string,
    pageNumber: number = 1,
    pageSize: number = 10
  ): Observable<PagedResult<Order[]>> {

    let params = new HttpParams()
      .set('PageNumber', pageNumber.toString())
      .set('PageSize', pageSize.toString());
    if (orderDate) {
      params = params.set('OrderDate', orderDate);
    }
    if (totalValue) {
      params = params.set('TotalValue', totalValue);
    }
    if( orderStatus) {
      params = params.set('OrderStatus', orderStatus);
    }
    
    return this.http.get<PagedResult<Order[]>>(
      `${this.apiUrl}/GetOrders`,
      { params }
    );
  }

  SearchOrdered(orderStatus: string): Observable<PagedResult<Order[]>> { 
    let params = new HttpParams()
      .set('orderStatus', orderStatus);  

    return this.http.get<PagedResult<Order[]>>(
      `${this.apiUrl}/SearchOrdered`,
      { params }
    );
  }

  createOrder(Order: Order): Observable<ApiResponse<Order>> {
    return this.http.post<ApiResponse<Order>>(
      `${this.apiUrl}/CreateOrder`,
      Order
    );
  }

    createOrderSideCart(Order: OrderSideCart): Observable<ApiResponse<OrderSideCart>> {
    return this.http.post<ApiResponse<OrderSideCart>>(
      `${this.apiUrl}/CreateOrder`,
      Order
    );
  }

  updateOrder(Order: Order): Observable<ApiResponse<Order>> {
    return this.http.put<ApiResponse<Order>>(
      `${this.apiUrl}/UpdateOrder/${Order.id}`,
      Order
    );
  }

  updateStatusOrder(Order: Order): Observable<ApiResponse<Order>> {
    return this.http.put<ApiResponse<Order>>(
      `${this.apiUrl}/UpdateStatusOrder/${Order.id}`,
      Order
    );
  }

  deleteOrder(id: string): Observable<ApiResponse<null>> {
    return this.http.delete<ApiResponse<null>>(
      `${this.apiUrl}/DeleteOrder/${id}`
    );
  }
}
