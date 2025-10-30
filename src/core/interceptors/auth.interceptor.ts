import { HttpInterceptorFn } from '@angular/common/http';
import { inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  
  const platformId = inject(PLATFORM_ID);

  // --- REFINAMENTO ---
  // Se a URL da requisição incluir o path de autenticação (ex: '/api/auth'),
  // não faça nada e apenas continue. Ajuste '/api/auth' para o path da sua API de login.
  if (req.url.includes('/api/auth/Login')) {
    console.log('Requisição de login detectada, sem token adicionado.');
    return next(req);
  }
  // --- FIM DO REFINAMENTO ---


  if (isPlatformBrowser(platformId)) {
    const token = localStorage.getItem('access_token');

    console.log('AuthInterceptor: Adicionando token à requisição.', token);

    if (!token) {
      return next(req);
    }

    const reqWithAuth = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });

    return next(reqWithAuth);
  }

  return next(req);
};
