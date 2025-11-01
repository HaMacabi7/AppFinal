import { Component, ViewChild } from '@angular/core';
import { alumnoService } from '../../services/alumnoService';
import { Alumno } from '../../models/Alumno';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import Swal from 'sweetalert2';
import { MatPaginatorModule } from '@angular/material/paginator';
import { CommonListar } from '../common-listar';

@Component({
  selector: 'app-alumnos',
  imports: [CommonModule, RouterLink, MatPaginatorModule],
  templateUrl: './alumnos.html',
  styleUrl: './alumnos.css',
})
export class Alumnos extends CommonListar<Alumno, alumnoService> {
  //Sobrescribe título que mostrará el listado
  override titulo = 'Listado de Alumnos';

  //Define nombre modelo (usado en mensajes SweetAlert)
  protected override nombreModel = Alumno.name;

  //Inyecta servicio alumnoService y lo pasa al constructor padre
  constructor(service: alumnoService) {
    super(service);
  }

  buscar(texto: string): void {
    texto = texto.trim();

    if (texto === '') {
      this.paginaActual = 0;
      this.paginar({
        pageIndex: 0,
        pageSize: this.totalPorPagina,
        length: this.totalRegistros,
        previousPageIndex: 0,
      });
      return;
    }

    this.service.filtrarPorNombre(texto).subscribe((lista) => {
      this.lista = lista;
      this.totalRegistros = lista.length;
    });
  }
}

//Clase concreta hereda toda la lógica genérica de CommonListar
