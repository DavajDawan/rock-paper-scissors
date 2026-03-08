import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { SessionService } from '../services/session/session';

// Route guard that prevents access to protected routes
// if the user is not logged in
export const authGuard: CanActivateFn = () => {

  // Inject required services
  const session = inject(SessionService);
  const router = inject(Router);

  // Check authentication state
  if (!session.isLoggedIn()) {

    // Redirect unauthenticated users to login page
    router.navigate(['/login']);
    return false;
  }

  // Allow navigation if user is authenticated
  return true;
};