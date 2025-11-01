import { Component, ViewChild } from '@angular/core';
import { Examen } from '../../models/Examen';
import { Alumno } from '../../models/Alumno';
import { Curso } from '../../models/Curso';
import { cursoService } from '../../services/cursoService';
import { alumnoService } from '../../services/alumnoService';
import { ActivatedRoute } from '@angular/router';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import {
  MatAnchor,
  MatButtonModule,
  MatMiniFabButton,
} from '@angular/material/button';
import { MatTab, MatTabGroup } from '@angular/material/tabs';
import { MatCardModule } from '@angular/material/card';
import {
  MatFormField,
  MatInput,
  MatInputModule,
} from '@angular/material/input';
import { ReactiveFormsModule } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { ResponderExamenModal } from './responder-examen-modal';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatFormFieldModule } from '@angular/material/form-field';
import { CommonModule } from '@angular/common';
import { respuestaService } from '../../services/respuestaService';
import { Respuesta } from '../../models/Respuesta';
import Swal from 'sweetalert2';
import { VerExamenModal } from './ver-examen-modal';

@Component({
  selector: 'app-responder-examen',
  imports: [
    MatFormFieldModule,
    ReactiveFormsModule,
    MatExpansionModule,
    MatCardModule,
    MatTableModule,
    MatAnchor,
    MatPaginatorModule,
    MatInputModule,
    MatButtonModule,
    CommonModule,
  ],
  templateUrl: './responder-examen.html',
  styleUrl: './responder-examen.css',
})
export class ResponderExamen {
  alumno!: Alumno;
  curso!: Curso;
  examenes: Examen[] = [];

  mostrarColumnasExamenes = [
    'id',
    'nombre',
    'asignaturas',
    'preguntas',
    'responder',
    'ver',
  ];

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
    private cursoService: cursoService,
    private alumnoService: alumnoService,
    private respuestaService: respuestaService,
    public dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const idParam = params.get('id');
      if (!idParam) {
        return;
      }
      const id = Number(idParam);
      this.alumnoService.ver(id).subscribe((alumno) => {
        this.alumno = alumno;
        this.cursoService
          .obtenerCursoPorAlumnoId(this.alumno)
          .subscribe((curso) => {
            this.curso = curso;
            this.examenes = curso && curso.examenes ? curso.examenes : [];
            this.datos.data = this.examenes;
          });
      });
    });
  }

  responderexamen(examen: Examen): void {
    const modalRef = this.dialog.open(ResponderExamenModal, {
      width: '750px',
      data: { curso: this.curso, alumno: this.alumno, examen: examen },
    });

    /*
    modalRef
      .afterClosed()
      .subscribe((respuestasMap: Map<number, Respuesta>) => {
        if (respuestasMap) {
          const respuestas: Respuesta[] = Array.from(respuestasMap.values());
          this.respuestaService.crear(respuestas).subscribe((rs) => {
            examen.respondido = true;
            Swal.fire('Enviadas', 'Preguntas enviadas con éxito', 'success');
            console.log(rs);
          });
        }
      });
    */
    modalRef
      .afterClosed()
      .subscribe((respuestasMap: Map<number, Respuesta>) => {
        // Si no hay respuestas, NO cerrar modal todavía
        if (!respuestasMap) {
          return;
        }

        const totalPreguntas = examen.preguntas!.length;
        const respuestas: Respuesta[] = Array.from(respuestasMap.values());

        // Validar cantidad
        if (respuestas.length !== totalPreguntas) {
          Swal.fire(
            'Incompleto',
            'Debes responder todas las preguntas antes de enviar',
            'warning'
          );
          this.responderexamen(examen); // Volvemos a abrir modal
          return;
        }

        // Validar que todas tengan texto válido
        const vacias = respuestas.filter(
          (r) => !r.texto || r.texto.trim().length === 0
        );
        if (vacias.length > 0) {
          Swal.fire(
            'Incompleto',
            'Asegúrate de que todas las respuestas tengan contenido',
            'warning'
          );
          this.responderexamen(examen); // reabrir
          return;
        }

        // OK: Enviar respuestas
        this.respuestaService.crear(respuestas).subscribe(() => {
          examen.respondido = true;
          Swal.fire('Enviadas', 'Preguntas enviadas con éxito', 'success');
        });
      });
  }

  verExamen(examen: Examen): void {
    this.respuestaService
      .obtenerRespuestasPorAlumnoPorExamen(this.alumno, examen)
      .subscribe((rs) => {
        const modalRef = this.dialog.open(VerExamenModal, {
          width: '750px',
          data: { curso: this.curso, examen: examen, respuestas: rs },
        });

        modalRef.afterClosed().subscribe(() => {
          console.log('Modal ver examen cerrado');
        });
      });
  }
}
