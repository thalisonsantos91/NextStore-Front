import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiResponse } from '../../app/models/api-response.model';
import { Customer } from '../model/customer.model';

@Injectable({
  providedIn: 'root'
})

export class CustomerService {

  private readonly apiUrl = 'http://localhost:8084/api/customer';

  constructor(private http: HttpClient) { }

  createProduct(customer: Customer): Observable<ApiResponse<Customer>> {
    return this.http.post<ApiResponse<Customer>>(
      `${this.apiUrl}/CreateCustomer`,
      customer
    );
  }

  getCustomerByEmail(): Observable<ApiResponse<Customer>> {
    return this.http.get<ApiResponse<Customer>>(
      `${this.apiUrl}/GetCustomerByEmail`      
    );
  }

  updateCustomer(customer: Customer): Observable<ApiResponse<Customer>> {
    return this.http.put<ApiResponse<Customer>>(
      `${this.apiUrl}/UpdateCustomer/${customer.id}`,
      customer
    );
  }
}
