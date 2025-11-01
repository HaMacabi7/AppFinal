import { Component, ViewChild } from '@angular/core';
import {
  MatAutocompleteModule,
  MatAutocompleteSelectedEvent,
} from '@angular/material/autocomplete';
import { Curso } from '../../models/Curso';
import { ActivatedRoute, Router } from '@angular/router';
import { cursoService } from '../../services/cursoService';
import { examenService } from '../../services/examenService';
import { MatFormField, MatInput } from '@angular/material/input';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Examen } from '../../models/Examen';
import { map, switchMap } from 'rxjs/operators';
import { of } from 'rxjs';
import { MatCardModule } from '@angular/material/card';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import Swal from 'sweetalert2';
import { MatMiniFabButton, MatAnchor } from '@angular/material/button';
import { MatTab, MatTabGroup } from '@angular/material/tabs';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';

@Component({
  selector: 'app-asignar-examenes',
  imports: [
    MatAutocompleteModule,
    MatFormField,
    MatInput,
    ReactiveFormsModule,
    MatCardModule,
    MatTableModule,
    MatMiniFabButton,
    MatAnchor,
    MatTab,
    MatTabGroup,
    MatPaginatorModule,
  ],
  templateUrl: './asignar-examenes.html',
  styleUrl: './asignar-examenes.css',
})
export class AsignarExamenes {
  curso!: Curso;
  autocompleteControl = new FormControl();
  examenesFiltrados: Examen[] = [];
  examenesAsignar: Examen[] = [];
  examenes: Examen[] = [];

  mostrarColumnas = ['nombre', 'asignatura', 'eliminar'];
  mostrarColumnasExamenes = ['id', 'nombre', 'asignaturas', 'eliminar'];
  tabIndex = 0;

  datos = new MatTableDataSource<Examen>([]);

  @ViewChild(MatPaginator)
  set matPaginator(paginator: MatPaginator) {
    if (paginator) {
      this.datos.paginator = paginator;
      paginator._intl.itemsPerPageLabel = 'Registros por página';
      paginator._intl.changes.next();
    }
  }

  pageSizeOptions: number[] = [5, 10, 20];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private cursoService: cursoService,
    private examenService: examenService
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
        this.examenes = this.curso.examenes;
        this.datos.data = this.examenes;
      });
      //cuando escriba algo
      this.autocompleteControl.valueChanges
        .pipe(
          map(
            (
              valor //si tiene un obj extra su nombre
            ) => (typeof valor === 'string' ? valor : valor?.nombre ?? '')
          ),
          switchMap(
            (valor) =>
              valor.length > 0 //si hay texto se llama al back
                ? this.examenService.filtrarPorNombre(valor)
                : of([]) // stream vacío si no hay texto
          )
        ) //almceno esos examenes
        .subscribe((examenes) => (this.examenesFiltrados = examenes));
    });
  }

  mostrarNombre(examen?: Examen): string {
    return examen ? examen.nombre! : '';
  }

  seleccionarExamen(event: MatAutocompleteSelectedEvent): void {
    const examen = event.option.value as Examen;
    if (!this.existe(examen.id!)) {
      //si examen no existe
      this.examenesAsignar = this.examenesAsignar.concat(examen);
    } else {
      Swal.fire(
        'Error',
        `El examen ${examen.nombre} ya está asignado al curso`,
        'error'
      );
    }
    this.autocompleteControl.setValue('');
    event.option.deselect();
    event.option.focus();
  }

  private existe(id: number): boolean {
    let existe = false;
    this.examenesAsignar.concat(this.examenes).forEach((e) => {
      if (id === e.id) {
        existe = true;
      }
    });
    return existe;
  }

  eliminarDelAsignar(examen: Examen) {
    this.examenesAsignar = this.examenesAsignar.filter(
      (e) => examen.id !== e.id
    );
  }

  asignar(): void {
    this.cursoService
      .asignarExamenes(this.curso, this.examenesAsignar)
      .subscribe((curso) => {
        this.examenes = this.examenes.concat(this.examenesAsignar);
        this.datos.data = [...this.examenes];
        this.examenesAsignar = [];
        Swal.fire(
          'Asignados:',
          `Exámenes asignados con éxito al curso ${curso.nombre}`,
          'success'
        );
        this.tabIndex = 1;
      });
  }

  eliminarExamenDelCurso(examen: Examen): void {
    Swal.fire({
      title: '¿Estás seguro?',
      text: `¿Seguro que desea eliminar a ${examen.nombre}?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Si, Eliminar!',
    }).then((result) => {
      if (result.isConfirmed) {
        this.cursoService
          .eliminarExamen(this.curso, examen)
          .subscribe((curso) => {
            this.examenes = this.examenes.filter((e) => e.id !== examen.id);
            //this.iniciarPáginador();
            this.datos.data = [...this.examenes];
            Swal.fire(
              'Eliminado:',
              `${examen.nombre} eliminado del curso ${curso.nombre}`,
              'success'
            );
          });
      }
    });
  }
}
