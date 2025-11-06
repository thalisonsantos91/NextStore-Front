import { inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { CanActivateFn, Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { AuthService } from '../../login/service/auth.service';

export const authGuard: CanActivateFn = async () => {
  const router = inject(Router);
  const platformId = inject(PLATFORM_ID);
  const authService = inject(AuthService);

  if (!isPlatformBrowser(platformId)) {
    return true;
  }

  const redirectToLogin = () => {
    authService.logout();
    router.navigate(['/login']);
    return false;
  };

  const accessToken = localStorage.getItem('access_token');
  const refreshToken = localStorage.getItem('refresh_token');
  
  if (!refreshToken) {
    return redirectToLogin();
  }

  try {

    await firstValueFrom(
      authService.refreshToken(accessToken ?? '', refreshToken)
    );

    return true;
  } catch (error) {
    return redirectToLogin();
  }
};
