import { inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { CanActivateFn, Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { AuthService } from '../../login/service/auth.service';

export const authGuard: CanActivateFn = async () => {
  const router = inject(Router);
  const platformId = inject(PLATFORM_ID);
  const authService = inject(AuthService);

  // Se não estiver rodando no navegador (SSR, etc.), não faz validação de token
  if (!isPlatformBrowser(platformId)) {
    return true;
  }

  const accessToken = localStorage.getItem('access_token');
  const refreshToken = localStorage.getItem('refresh_token');

  if (!refreshToken) {
    router.navigate(['/login']);
    authService.logout();
    return false;
  }

  try {

    const result = await firstValueFrom(
      authService.refreshToken(accessToken ?? '', refreshToken)
    );

    if (result?.accessToken) {
      localStorage.setItem('access_token', result.accessToken);
    }

    if (result?.refreshToken) {
      localStorage.setItem('refresh_token', result.refreshToken);
    }

    return true;
  } catch (error) {
    console.error('Erro ao renovar token:', error);
    authService.logout();
    router.navigate(['/login']);
    return false;
  }
};
