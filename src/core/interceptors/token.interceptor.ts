import {
  HttpErrorResponse,
  HttpEvent,
  HttpHandlerFn,
  HttpInterceptorFn,
  HttpRequest
} from '@angular/common/http';
import { inject } from '@angular/core';
import { BehaviorSubject, Observable, catchError, filter, switchMap, take, throwError } from 'rxjs';
import { AuthService } from '../../login/service/auth.service'; 

// Variáveis para lidar com o 'race condition'
let isRefreshing = false;
let refreshTokenSubject: BehaviorSubject<string | null> = new BehaviorSubject<string | null>(null);

const addTokenToRequest = (req: HttpRequest<any>, token: string) => {
  return req.clone({
    setHeaders: { Authorization: `Bearer ${token}` }
  });
};

const handle401Error = (
  req: HttpRequest<any>,
  next: HttpHandlerFn,
  authService: AuthService
): Observable<HttpEvent<any>> => {

  if (!isRefreshing) {
    isRefreshing = true;
    refreshTokenSubject.next(null); 

    const accessToken = localStorage.getItem('access_token');
    const refreshToken = localStorage.getItem('refresh_token');

    if (accessToken && refreshToken) {
      return authService.refreshToken(accessToken, refreshToken).pipe(
        switchMap((newToken: string) => {
          isRefreshing = false;
          localStorage.setItem('access_token', newToken);
          refreshTokenSubject.next(newToken);           
          return next(addTokenToRequest(req, newToken));
        }),
        catchError((err) => {
          isRefreshing = false;
          authService.logout(); 
          return throwError(() => err);
        })
      );
    } else {     
      isRefreshing = false;
      authService.logout();
      return throwError(() => new Error('No tokens found for refresh.'));
    }

  } else {
    
    return refreshTokenSubject.pipe(
      filter(token => token != null),
      take(1), 
      switchMap(jwt => {        
        return next(addTokenToRequest(req, jwt!));
      })
    );
  }
};

export const tokenInterceptor: HttpInterceptorFn = (req: HttpRequest<any>, next: HttpHandlerFn): Observable<HttpEvent<any>> => {
  const authService = inject(AuthService); 
  const token = localStorage.getItem('access_token');

  let clonedReq = req;
  
  if (token) {
    clonedReq = addTokenToRequest(req, token);
  }

  return next(clonedReq).pipe(
    catchError((error: HttpErrorResponse) => {
     
      if (error.status === 401) {
        return handle401Error(clonedReq, next, authService);
      }
      return throwError(() => error);
    })
  );
};