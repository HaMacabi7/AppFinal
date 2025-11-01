import {Directive, ViewChild } from '@angular/core';
import Swal from 'sweetalert2';

//Declara plantilla genérica componente para listar entidades con paginación 
//y eliminación; será heredada por componentes concretos (como AlumnosListarComponent)

import {
  MatPaginator,
  PageEvent,
} from '@angular/material/paginator';
import { Generic } from '../models/generic';
import { commonService } from '../services/commonService';

@Directive() 
export abstract class CommonListar<E extends Generic, S extends commonService<E> > {
  titulo!: string;

  //Lista (alumnos, cursos, etc.) obtenidos backend
  lista: E[] = []; 
  protected nombreModel!: string;

  totalRegistros = 0; //total alumnos BD
  paginaActual = 0; //índice de página actual
  totalPorPagina = 10;
  pageSizeOptions: number[] = [5, 10, 25, 100];

  @ViewChild(MatPaginator) paginator!: MatPaginator;

   //Constructor recibe servicio específico (alumnoService, cursoService, etc.)
  constructor(protected service: S) {}

  //Hook ciclo de vida (para cargar datos)
  ngOnInit(): void {
    //Carga primera página
    this.calcularRangos();
  }

  //Cuando usuario cambia página o elige n° registros mostrar
  paginar(event: PageEvent): void {
    //Actualizar valores
    this.paginaActual = event.pageIndex;
    this.totalPorPagina = event.pageSize;
    //volver a consultar back
    this.calcularRangos();
  }

  private calcularRangos() {
    //Llama listarPaginas() pasándole num página y tamaño
    this.service
      .listarPaginas(
        this.paginaActual.toString(),
        this.totalPorPagina.toString()
      )
      .subscribe( //se suscribe para recibir respuesta
        (
          p //Lista paginada
        ) => {
          this.lista = p.content as E[];
          this.totalRegistros = p.totalElements as number;
          this.paginator._intl.itemsPerPageLabel = 'Registros por página';
        }
      );
  }

  public eliminar(e: E): void {
    Swal.fire({
      title: '¿Estás seguro?',
      text: `¿Seguro que desea eliminar a ${e.nombre}?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Si, Eliminar!',
    }).then((result) => {
      if (result.isConfirmed) {
        this.service.eliminar(e.id!).subscribe({
          next: () => {
            this.calcularRangos();
            Swal.fire(
              'Eliminado',
              `${this.nombreModel} ${e.nombre} eliminado`,
              'success'
            );
          },
          error: (err) => {
            console.error(err);
            Swal.fire('Error', 'No se pudo eliminar el alumno', 'error');
          },
        });
      }
    });
  }
}
