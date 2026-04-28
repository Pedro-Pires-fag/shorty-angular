import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = () => {
  const router = inject(Router);

  const isLogged = localStorage.getItem('auth');

  if (isLogged) {
    return true;
  }

  router.navigate(['/']);
  return false;
};