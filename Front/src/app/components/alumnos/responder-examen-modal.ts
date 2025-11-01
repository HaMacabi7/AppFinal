import { Component, Inject } from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialogRef,
} from '@angular/material/dialog';
import { Curso } from '../../models/Curso';
import { Alumno } from '../../models/Alumno';
import { Examen } from '../../models/Examen';
import { MatAnchor, MatButtonModule } from '@angular/material/button';
import { MatExpansionModule } from '@angular/material/expansion';
import {
  MatFormField,
  MatInput,
  MatInputModule,
} from '@angular/material/input';
import { Pregunta } from '../../models/Pregunta';
import { Respuesta } from '../../models/Respuesta';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { ReactiveFormsModule } from '@angular/forms';
import { Event } from '@angular/router';

@Component({
  selector: 'app-responder-examen-modal',
  standalone: true,
  imports: [
    MatDialogModule,
    MatAnchor,
    MatExpansionModule,
    CommonModule,
    MatFormField,
    MatInput,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatButtonModule,
    MatInputModule,
  ],
  templateUrl: './responder-examen-modal.html',
  styleUrl: './responder-examen-modal.css',
})
export class ResponderExamenModal {
  curso!: Curso;
  alumno!: Alumno;
  examen!: Examen;

  respuestas = new Map<number, Respuesta>();

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    public modalRef: MatDialogRef<ResponderExamenModal>
  ) {}

  ngOnInit(): void {
    this.curso = this.data.curso as Curso;
    this.alumno = this.data.alumno as Alumno;
    this.examen = this.data.examen as Examen;
  }

  cancelar(): void {
    this.modalRef.close();
  }

  responder(pregunta: Pregunta, texto: string): void {
    if (!texto || texto.trim().length === 0) {
      this.respuestas.delete(pregunta.id!); //si estaba guardado, se borra
      return; //no guardar respuestas vacías
    }

    const respuesta = new Respuesta();
    respuesta.alumno = this.alumno;
    respuesta.pregunta = pregunta;
    const examen = new Examen();
    examen.id = this.examen.id;
    examen.nombre = this.examen.nombre;
    respuesta.pregunta.examen = examen;
    respuesta.texto = texto;

    this.respuestas.set(pregunta.id!, respuesta);
    console.log(this.respuestas);
  }
}
