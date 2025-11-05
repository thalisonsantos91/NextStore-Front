import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiResponseToken } from '../../app/models/api-response-token.model';
import { Customer } from '../model/customer.model';

@Injectable({
  providedIn: 'root'
})

export class CustomerService {

  private readonly apiUrl = 'http://localhost:8084/api/auth';

  constructor(private http: HttpClient) { }  
}
