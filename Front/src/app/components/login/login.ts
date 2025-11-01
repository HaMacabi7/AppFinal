import { Component } from '@angular/core';
import { AuthService } from '../../services/authService';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  // Modelo para el formulario
  credentials = {
    username: '',
    password: ''
  };
  
  error: string | null = null;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onLogin(): void {
    this.error = null; // Limpiar error previo
    
    this.authService.login(this.credentials).subscribe({
      
      next: (response) => {
        
   
        Swal.fire({
          title: `¡Bienvenido, ${this.credentials.username}!`,
          text: 'Has iniciado sesión exitosamente.',
          icon: 'success',
          confirmButtonText: 'Continuar'
        }).then((result) => {

          if (result.isConfirmed) {
            this.router.navigate(['/alumnos']);
          }
        });
        
      },

      error: (err) => {
        console.error('Error en el login:', err);
        
        Swal.fire({
          title: 'Error de Autenticación',
          text: 'Credenciales inválidas. Por favor, inténtelo de nuevo.',
          icon: 'error',
          confirmButtonText: 'Ok'
        });
      }
    });
  }

}
