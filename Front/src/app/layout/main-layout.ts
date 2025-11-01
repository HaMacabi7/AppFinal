import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router'; // Importamos Router y RouterModule
import { CommonModule } from '@angular/common';
import { AuthService } from '../services/authService';


@Component({
  selector: 'app-main-layout',
  templateUrl: './main-layout.html',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule // Necesario para [routerLink] y <router-outlet>
  ]
})
export class MainLayoutComponent {
  
  // Inyectamos los servicios que necesitamos
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}


  logout(): void {
    this.authService.logout(); // Llama al método logout de tu servicio
    this.router.navigate(['/login']); // Redirige al login
  }
}

