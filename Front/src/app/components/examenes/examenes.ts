import { Component } from '@angular/core';
import { CommonListar } from '../common-listar';
import { Examen } from '../../models/Examen';
import { examenService } from '../../services/examenService';
import { MatPaginatorModule } from '@angular/material/paginator';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-examenes',
  imports: [MatPaginatorModule, CommonModule, RouterLink],
  templateUrl: './examenes.html',
  styleUrl: './examenes.css',
})
export class Examenes extends CommonListar<Examen, examenService> {
  //Sobrescribe título que mostrará el listado
  override titulo = 'Listado de Exámenes';

  //Define nombre modelo (usado en mensajes SweetAlert)
  protected override nombreModel = Examen.name;

  //Inyecta servicio examenService y lo pasa al constructor padre
  constructor(service: examenService) {
    super(service);
  }
}
