import { inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { CanActivateFn, Router, ActivatedRouteSnapshot } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { AuthService } from '../../login/service/auth.service';
import { jwtDecode } from 'jwt-decode';

export const authGuard: CanActivateFn = async (route: ActivatedRouteSnapshot) => {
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

    if (result?.accessToken)
      localStorage.setItem('access_token', result.accessToken);

    if (result?.refreshToken)
      localStorage.setItem('refresh_token', result.refreshToken);

    const newToken = result?.accessToken ?? accessToken;

    if (!newToken) {
      router.navigate(['/login']);
      return false;
    }

    const decoded: any = jwtDecode(newToken);

    const userRoles = Array.isArray(decoded.roles)
      ? decoded.roles
      : [decoded.roles];

    let currentRoute = route;
    while (currentRoute.firstChild) {
      currentRoute = currentRoute.firstChild;
    }

    const allowedRoles = currentRoute.data?.['roles'] as string[] | undefined;

    console.log('User Roles:', userRoles);
    console.log(currentRoute.data?.['roles'] );

    // Se a rota exige role e o user não tem → bloqueia
    if (allowedRoles && !allowedRoles.some(r => userRoles.includes(r))) {
      router.navigate(['/home']);       
      return false;
    }

    return true;

  } catch (error) {
    console.error('Erro ao renovar token:', error);
    authService.logout();
    router.navigate(['/login']);
    return false;
  }
};
