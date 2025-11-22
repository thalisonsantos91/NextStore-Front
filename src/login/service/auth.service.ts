import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Auth } from '../model/auth.model';
import { ApiResponseToken } from '../../app/models/api-response-token.model';
import { jwtDecode } from 'jwt-decode';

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

  getUserRoles(): string[] {
    const token = localStorage.getItem('access_token');
    if (!token) return [];

    const decoded: any = jwtDecode(token);

    return Array.isArray(decoded.roles)
      ? decoded.roles
      : [decoded.roles];
  }

  isInRole(role: string): boolean {
    return this.getUserRoles().includes(role);
  }

  getNameToken(): string {
    const token = localStorage.getItem('access_token');
    if (!token) return '';

    const decoded: any = jwtDecode(token);

    return (decoded.name) || '';
  }
}
