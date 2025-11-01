import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

import { map, take } from 'rxjs/operators';
import { AuthService } from '../../services/authService';

/**
 * Guardia funcional (moderno en Angular)
 * Verifica si el usuario está autenticado antes de activar una ruta.
 */
export const authGuard: CanActivateFn = (route, state) => {
  
  const authService = inject(AuthService);
  const router = inject(Router);

  // Usamos el observable 'isAuthenticated' del servicio
  return authService.isAuthenticated.pipe(
    take(1), // Tomamos solo el primer valor
    map(isAuthenticated => {
      if (isAuthenticated) {
        return true; // Usuario logueado, permite el acceso
      } else {
        // Usuario no logueado, redirige a /login
        return router.createUrlTree(['/login']);
      }
    })
  );
};

