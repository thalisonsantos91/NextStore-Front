import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiResponse } from '../../app/models/api-response.model';
import { Auth } from '../model/auth.model';

@Injectable({
  providedIn: 'root'
})

export class AuthService {

  private readonly apiUrl = 'http://localhost:8084/api/auth';

  constructor(private http: HttpClient) { }

  auth(auth: Auth): Observable<ApiResponse<Auth>> {
    console.log(auth);
    return this.http.post<ApiResponse<Auth>>(
      `${this.apiUrl}/Login`,
      auth
    );
  }
}
