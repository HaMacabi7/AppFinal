import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';

// Modelo para la respuesta del token
export interface TokenResponse {
  token: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  //Apuntar a login
  private baseUrl = 'http://localhost:8091/api/login';
  
  // Usa BehaviorSubject para saber si usuario está autenticado
  private authState = new BehaviorSubject<boolean>(this.hasToken());
  public isAuthenticated = this.authState.asObservable();

  constructor(private http: HttpClient) { }

  /**
   * Intenta loguear al usuario
   */
  login(credentials: { username: string, password: string }): Observable<TokenResponse> {
    return this.http.post<TokenResponse>(`${this.baseUrl}`, credentials).pipe(
      tap(response => {
        // Guardamos el token en localStorage
        localStorage.setItem('jwt_token', response.token);
        // Notificamos a la app que el estado de autenticación cambió
        this.authState.next(true);
      })
    );
  }

  /**
   * Registra un nuevo usuario
   */
  register(data: { username: string, password: string, email: string }): Observable<any> {
    return this.http.post<any>(`${this.baseUrl}/registro`, data);
  }

  /**
   * Cierra la sesión del usuario
   */
  logout(): void {
    localStorage.removeItem('jwt_token');
    // Notificamos a la app que el estado de autenticación cambió
    this.authState.next(false);
  }

  /**
   * Obtiene el token actual
   */
  getToken(): string | null {
    return localStorage.getItem('jwt_token');
  }

  /**
   * Verifica si existe un token
   */
  private hasToken(): boolean {
    return !!localStorage.getItem('jwt_token');
  }
}
