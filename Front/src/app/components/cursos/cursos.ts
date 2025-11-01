import { Component } from '@angular/core';
import { CommonListar } from '../common-listar';
import { Curso } from '../../models/Curso';
import { cursoService } from '../../services/cursoService';
import { CommonModule } from '@angular/common';
import { MatPaginatorModule } from '@angular/material/paginator';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cursos',
  imports: [CommonModule, MatPaginatorModule, RouterLink],
  templateUrl: './cursos.html',
  styleUrl: './cursos.css'
})
export class Cursos extends CommonListar<Curso, cursoService> {

  //Sobrescribe título que mostrará el listado
  override titulo = 'Listado de Cursos';

  //Define nombre modelo (usado en mensajes SweetAlert)
    protected override nombreModel = Curso.name

   //Inyecta servicio cursoService y lo pasa al constructor padre
    constructor(service: cursoService) {
      super(service);
    }

}
