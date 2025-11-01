import { Component } from '@angular/core';
import { CommonForm } from '../common-form';
import { Curso } from '../../models/Curso';
import { cursoService } from '../../services/cursoService';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-curso-form',
  imports: [FormsModule, RouterLink],
  templateUrl: './curso-form.html',
  styleUrl: './curso-form.css'
})
export class CursoForm extends CommonForm<Curso, cursoService> {

   override titulo = 'Crear Curso';

  constructor(service: cursoService, router: Router, route: ActivatedRoute) {
    // Llama constructor padre (CommonForm) pasando las dependencias
    super(service, router, route);
    this.model = new Curso();
    //Define ruta a la que redirige después de guardar
    this.redirect = '/cursos';
    this.nombreModel = Curso.name;
  }

}
