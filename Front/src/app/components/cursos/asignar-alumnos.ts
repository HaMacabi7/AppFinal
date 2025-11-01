import { Component, ViewChild } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatInputModule } from '@angular/material/input';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { Curso } from '../../models/Curso';
import { ActivatedRoute } from '@angular/router';
import { cursoService } from '../../services/cursoService';
import { alumnoService } from '../../services/alumnoService';
import { Alumno } from '../../models/Alumno';
import { SelectionModel } from '@angular/cdk/collections';
import { ReactiveFormsModule } from '@angular/forms';
import Swal from 'sweetalert2';
import { MatCardModule } from '@angular/material/card';
import { MatTabsModule } from '@angular/material/tabs';
import { MatFormFieldModule } from '@angular/material/form-field';
import { CommonModule } from '@angular/common';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';

@Component({
  selector: 'app-asignar-alumnos',
  standalone: true,
  imports: [
    MatTableModule,
    MatInputModule,
    MatCheckboxModule,
    MatButtonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatTabsModule,
    MatFormFieldModule,
    CommonModule,
    MatPaginatorModule,
  ],
  templateUrl: './asignar-alumnos.html',
  styleUrl: './asignar-alumnos.css',
})
export class AsignarAlumnos {
  curso!: Curso;
  alumnosAsignar: Alumno[] = [];
  alumnos: Alumno[] = [];
  tabIndex = 0;

  datos = new MatTableDataSource<Alumno>([]);

  //@ViewChild(MatPaginator, { static: true }) paginator!: MatPaginator;

  @ViewChild(MatPaginator)
  set matPaginator(paginator: MatPaginator) {
    if (paginator) {
      this.datos.paginator = paginator;
      paginator._intl.itemsPerPageLabel = 'Registros por página';
      paginator._intl.changes.next();
    }
  }

  pageSizeOptions: number[] = [5, 10, 20];

  mostrarColumnas: string[] = ['nombre', 'apellido', 'seleccion'];
  mostrarColumnasAlumnos: string[] = [
    'id',
    'nombre',
    'apellido',
    'email',
    'eliminar',
  ];
  seleccion: SelectionModel<Alumno> = new SelectionModel<Alumno>(true, []);

  constructor(
    private route: ActivatedRoute,
    private cursoService: cursoService,
    private alumnoService: alumnoService
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const idParam = params.get('id');
      if (!idParam) {
        return;
      }
      const id = Number(idParam);
      this.cursoService.ver(id).subscribe((c) => {
        this.curso = c;
        this.alumnos = this.curso.alumnos;
        //this.iniciarPáginador();
        this.datos.data = this.alumnos;
      });
    });
  }

  /*
  iniciarPáginador(): void {
    this.datos = new MatTableDataSource<Alumno>(this.alumnos);
    this.datos.paginator = this.paginator;
    this.paginator._intl.itemsPerPageLabel = 'Registros por página';
  }
  */

  filtrar(nombre: string): void {
    nombre = nombre !== undefined ? nombre.trim() : '';
    if (nombre !== '') {
      this.alumnoService.filtrarPorNombre(nombre).subscribe(
        (alumnos) =>
          (this.alumnosAsignar = alumnos.filter((a) => {
            let filtrar = true;
            this.alumnos.forEach((ca) => {
              if (a.id === ca.id) {
                filtrar = false;
              }
            });
            return filtrar;
          }))
      );
    }
  }

  estanTodosSeleccionados(): boolean {
    const seleccionados = this.seleccion.selected.length;
    const numAlumnos = this.alumnosAsignar.length;
    return seleccionados === numAlumnos;
  }

  seleccionarDesSeleccionarTodos(): void {
    this.estanTodosSeleccionados()
      ? this.seleccion.clear()
      : this.alumnosAsignar.forEach((a) => this.seleccion.select(a));
  }

  asignar(): void {
    this.cursoService
      .asignarAlumnos(this.curso, this.seleccion.selected)
      .subscribe(
        (c) => {
          this.tabIndex = 1;
          Swal.fire(
            'Asignados',
            `Alumnos asignados con éxito al curso ${this.curso.nombre}`,
            'success'
          );
          this.alumnos = this.alumnos.concat(this.seleccion.selected);
          //this.iniciarPáginador();
          this.datos.data = this.alumnos;
          this.alumnosAsignar = [];
          this.seleccion.clear();
        },
        (e) => {
          if (e.status === 500) {
            const mensaje = e.error.message as string;
            if (mensaje.indexOf('Duplicate') > -1) {
              Swal.fire(
                'Cuidado',
                `No se puede asignar porque está asociado a ${this.curso.nombre}`,
                'error'
              );
            }
          }
        }
      );
  }

  eliminarAlumno(alumno: Alumno): void {
    Swal.fire({
      title: '¿Estás seguro?',
      text: `¿Seguro que desea eliminar a ${alumno.nombre}?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Si, Eliminar!',
    }).then((result) => {
      if (result.isConfirmed) {
        this.cursoService
          .eliminarAlumno(this.curso, alumno)
          .subscribe((curso) => {
            this.alumnos = this.alumnos.filter((a) => a.id !== alumno.id);
            //this.iniciarPáginador();
            this.datos.data = [...this.alumnos];
            Swal.fire(
              'Eliminado:',
              `${alumno.nombre} eliminado del curso ${curso.nombre}`,
              'success'
            );
          });
      }
    });
  }
}
