import { Component, Inject } from '@angular/core';
import { Examen } from '../../models/Examen';
import { Curso } from '../../models/Curso';
import { Respuesta } from '../../models/Respuesta';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatExpansionPanel, MatExpansionPanelHeader, MatExpansionPanelTitle, MatExpansionPanelDescription } from "@angular/material/expansion";

@Component({
  selector: 'app-ver-examen-modal',
  imports: [MatExpansionPanel, MatExpansionPanelHeader, MatExpansionPanelTitle, MatExpansionPanelDescription],
  templateUrl: './ver-examen-modal.html',
  styleUrl: './ver-examen-modal.css',
})
export class VerExamenModal {
  curso!: Curso;
  examen!: Examen;
  respuestas!: Respuesta[];

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    public modalRef: MatDialogRef<VerExamenModal>
  ) {}

  ngOnInit(): void {
    this.curso = this.data.curso as Curso;
    this.examen = this.data.examen as Examen;
    this.respuestas = this.data.respuestas as Respuesta[];
  }

  cerrar(): void {
    this.modalRef.close();
  }
}
