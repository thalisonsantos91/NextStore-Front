import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Auth } from '../model/auth.model';
import { ApiResponseToken } from '../../app/models/api-response-token.model';

export interface TokenData {
  accessToken: string;
  refreshToken: string;
  expiresAt: string;
}


@Injectable({
  providedIn: 'root'
})

export class AuthService {

  private readonly apiUrl = 'http://localhost:8084/api/auth';

  constructor(private http: HttpClient) { }

  auth(auth: Auth): Observable<ApiResponseToken<Auth>> {
    return this.http.post<ApiResponseToken<Auth>>(
      `${this.apiUrl}/Login`,
      auth
    );
  }

  
  refreshToken(accessToken: string, refreshToken: string): Observable<TokenData> {
    return this.http.post<ApiResponseToken<TokenData>>(
      `${this.apiUrl}/Refresh`,
      { accessToken, refreshToken }
    ).pipe(
      map(res => res.data) 
    );
  }

  logout(): void {    
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
  }
}
