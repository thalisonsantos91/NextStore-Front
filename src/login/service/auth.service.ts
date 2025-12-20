import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { isPlatformBrowser } from '@angular/common';
import { Observable, map } from 'rxjs';
import { Auth } from '../model/auth.model';
import { ApiResponseToken } from '../../app/models/api-response-token.model';
import { jwtDecode } from 'jwt-decode';
import { environment } from '../../environments/environment';

export interface TokenData {
  accessToken: string;
  refreshToken: string;
  expiresAt: string;
}


@Injectable({
  providedIn: 'root'
})

export class AuthService {

  private readonly apiUrl =  environment.apiUrl;

  constructor(
    private http: HttpClient,
    @Inject(PLATFORM_ID) private platformId: Object
  ) { }

  auth(auth: Auth): Observable<ApiResponseToken<Auth>> {
    return this.http.post<ApiResponseToken<Auth>>(
      `${this.apiUrl}/auth/Login`,
      auth
    );
  }


  refreshToken(accessToken: string, refreshToken: string): Observable<TokenData> {
    return this.http.post<ApiResponseToken<TokenData>>(
      `${this.apiUrl}/auth/Refresh`,
      { accessToken, refreshToken }
    ).pipe(
      map(res => res.data)
    );
  }

  logout(): void {
    // 4. Proteja o logout também
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
    }
  }

  getUserRoles(): string[] {

    if (!isPlatformBrowser(this.platformId)) {
      return [];
    }

    const token = localStorage.getItem('access_token');
    if (!token) return [];

    try {
      const decoded: any = jwtDecode(token);
      return Array.isArray(decoded.roles)
        ? decoded.roles
        : [decoded.roles];
    } catch (error) {
      return [];
    }
  }

  isInRole(role: string): boolean {
    return this.getUserRoles().includes(role);
  }
}
