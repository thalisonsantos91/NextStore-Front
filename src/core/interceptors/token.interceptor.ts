import {
  HttpErrorResponse,
  HttpEvent,
  HttpHandlerFn,
  HttpInterceptorFn,
  HttpRequest
} from '@angular/common/http';
import { inject, PLATFORM_ID } from '@angular/core';
import { BehaviorSubject, Observable, catchError, filter, switchMap, take, throwError } from 'rxjs';
import { AuthService } from '../../login/service/auth.service';
import { isPlatformBrowser } from '@angular/common';

// Variáveis para lidar com o 'race condition'
let isRefreshing = false;
const refreshTokenSubject = new BehaviorSubject<string | null>(null);

const addTokenToRequest = (req: HttpRequest<any>, token: string) => {
  console.log('Token adicionado ao header Authorization:', `Bearer ${token}`);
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
      return throwError(() => new Error('Token não encontrado ou expirado.'));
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

// export const tokenInterceptor: HttpInterceptorFn = (req: HttpRequest<any>, next: HttpHandlerFn): Observable<HttpEvent<any>> => {
//   console.log('INTERCEPTOR EXECUTADO PARA:', req.url);
//   const authService = inject(AuthService);


//   const publicEndpoints = [
//     '/api/product/SearchByHighlights',
//     '/api/auth/login'
//   ];

//   const isPublic = publicEndpoints.some(endpoint => req.url.toLowerCase().includes(endpoint.toLowerCase()));

//   if (isPublic) {
//     console.log(`INTERCEPTOR: Rota pública (${req.url}). Enviando sem token.`);
//     return next(req);
//   }

//   console.log(`INTERCEPTOR: Rota privada (${req.url}). Processando token...`);
//   const token = localStorage.getItem('access_token');
//   console.log('Token encontrado no localStorage:', token);

//   let clonedReq = req;

//   if (token) {
//     console.log('Token VÁLIDO. Adicionando ao header...');
//     clonedReq = addTokenToRequest(req, token);
//   } else {
//     console.warn('Token NULO para rota privada. Enviando sem header Auth.');
//   }

//   return next(clonedReq).pipe(
//     catchError((error: HttpErrorResponse) => {
//       if (error.status === 401) {
//         return handle401Error(clonedReq, next, authService);
//       }
//       return throwError(() => error);
//     })
//   );
// };

export const tokenInterceptor: HttpInterceptorFn = (req, next): Observable<HttpEvent<any>> => {
  const authService = inject(AuthService);
  const platformId = inject(PLATFORM_ID);

  const publicEndpoints = [
    '/api/auth/Login',
    '/api/product/SearchByHighlights'
  ];

  const isPublic = publicEndpoints.some(endpoint =>
    req.url.toLowerCase().includes(endpoint.toLowerCase())
  );

  console.log('Rota atual:', req.url, '| Pública:', isPublic);

  // SSR: ignora tokens e não tenta acessar o localStorage
  if (!isPlatformBrowser(platformId)) {
    console.log('Interceptor (SSR): Ignorando tokens.');
    return next(req.clone({ setHeaders: {} }));
  }

  if (isPublic) {
    console.log(`INTERCEPTOR: Rota pública (${req.url}).`);
    return next(req);
  }

  const token = localStorage.getItem('access_token');
  console.log('token de acesso encontrado:', token);

  if (token) {
    console.log('Interceptor: Token encontrado, adicionando ao header.');
    req = addTokenToRequest(req, token);
  } else {
    console.warn('Interceptor: Nenhum token encontrado para rota privada.');
  }

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401) {
        console.warn('Interceptor: Requisição 401 detectada. Tentando renovar token...');
        return handle401Error(req, next, authService);
      }
      return throwError(() => error);
    })
  );
};