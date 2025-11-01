import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../../services/authService';


/**
 * Interceptor funcional (moderno en Angular)
 * Añade el token JWT a las cabeceras de las peticiones salientes.
 */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  
  // Inyectamos el AuthService
  const authService = inject(AuthService);
  const token = authService.getToken();

  // Si el token existe...
  if (token) {
    // Clonamos la petición y le añadimos la cabecera 'Authorization'
    const clonedRequest = req.clone({
      headers: req.headers.set('Authorization', `Bearer ${token}`)
    });
    // Pasamos la petición clonada al siguiente manejador
    return next(clonedRequest);
  }

  // Si no hay token, la petición sigue sin modificarse
  return next(req);
};
