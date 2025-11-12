// src/core/interceptors/auth.interceptor.ts
import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { AuthService } from '../../login/service/auth.service';
import { catchError, switchMap, throwError } from 'rxjs';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const platformId = inject(PLATFORM_ID);
  if (!isPlatformBrowser(platformId)) return next(req);

  const authService = inject(AuthService);

  const isPublic = req.url.includes('/api/auth/Login') || req.url.includes('/api/auth/Refresh');
  if (isPublic) return next(req);

  const token = localStorage.getItem('access_token');
  const withAuth = token
    ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
    : req;

  return next(withAuth).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status !== 401) return throwError(() => error);

      const accessToken = localStorage.getItem('access_token');
      const refreshToken = localStorage.getItem('refresh_token');
      if (!accessToken || !refreshToken) return throwError(() => error);
      
      return authService.refreshToken(accessToken, refreshToken).pipe(
        switchMap((newAccess) => {
          localStorage.setItem('access_token', newAccess.accessToken);
          localStorage.setItem('refresh_token', newAccess.refreshToken);
          const retried = req.clone({ setHeaders: { Authorization: `Bearer ${newAccess}` } });
          return next(retried);
        }),
        catchError(err => throwError(() => err))
      );
    })
  );
};