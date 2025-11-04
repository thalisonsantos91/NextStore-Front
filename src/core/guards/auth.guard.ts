import { inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = () => {
  const router = inject(Router);
  const platformId = inject(PLATFORM_ID);
  
  if (!isPlatformBrowser(platformId)) {
    return true;
  }

  const redirectToLogin = () => {
    localStorage.clear(); 
    router.navigate(['/login']);
    return false;
  }; 

  const refreshToken = localStorage.getItem('refresh_token');
  const expiresAtString = localStorage.getItem('expires_at'); 

  if (!refreshToken || !expiresAtString) {   
    return redirectToLogin();
  }

  try {   
    const expirationDate = new Date(expiresAtString);
    const now = new Date(); 

    if (expirationDate < now) {
      return redirectToLogin();
    }
  
    return true;

  } catch (error) {
    console.error("Erro ao processar a data de expiração:", error);
    return redirectToLogin();
  }
};