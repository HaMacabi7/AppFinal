import { Component } from '@angular/core';
import { Examen } from '../../models/Examen';
import { examenService } from '../../services/examenService';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonForm } from '../common-form';
import { Asignatura } from '../../models/Asignatura';
import { Pregunta } from '../../models/Pregunta';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-examen-form',
  imports: [FormsModule, RouterLink],
  templateUrl: './examen-form.html',
  styleUrl: './examen-form.css',
})
export class ExamenForm extends CommonForm<Examen, examenService> {
  override titulo = 'Crear Examen';

  asignaturasPadre: Asignatura[] = [];
  asignaturasHija: Asignatura[] = [];


  constructor(service: examenService, router: Router, route: ActivatedRoute) {
    // Llama constructor padre (CommonForm) pasando las dependencias
    super(service, router, route);
    this.model = new Examen();
    //Define ruta a la que redirige después de guardar
    this.redirect = '/examenes';
    this.nombreModel = Examen.name;
  }

  //Si viene id por ruta carga examen para editar
  override ngOnInit() {
    this.route.paramMap.subscribe((params) => {
      const idParam = params.get('id');
      if (!idParam) return;

      const id = Number(idParam);
      this.service.ver(id).subscribe((m) => {
        this.model = m;
        this.titulo = 'Editar ' + this.nombreModel;
        this.cargarHijos();
      });
    });

    //Cargar asignaturas y filtrar solo PADRES
    this.service
      .findAllAsignatura()
      .subscribe(
        (asignaturas) =>
          (this.asignaturasPadre = asignaturas.filter((a) => !a.padre))
      );
  }

  public override crear(): void {
    if (this.model.preguntas?.length === 0) {
      Swal.fire('Error Preguntas', 'Examen debe tener preguntas', 'error');
      return;
    }
    this.eliminarPreguntasVacias();
    super.crear();
  }

  public override editar(): void {
    if (this.model.preguntas?.length === 0) {
      Swal.fire('Error Preguntas', 'Examen debe tener preguntas', 'error');
      return;
    }
    this.eliminarPreguntasVacias();
    super.editar();
  }

  cargarHijos() {
    const padre = this.model.asignaturaPadre; //guarda obj padre con hijos
    this.asignaturasHija = padre?.hijos ?? []; //si padre es null entonces combo hijas es []
  }

  compararAsignatura(a1: Asignatura, a2: Asignatura): boolean {
    //Si ambos son undefined (no hay selección) son iguales
    if (a1 === undefined && a2 === undefined) {
      return true;
    }

    //Si alguno vacío (null o undefined) es FALSE
    return a1 === null || a2 === null || a1 === undefined || a2 === undefined
      ? false
      : a1.id === a2.id; //pero si existen, compara por ID, son la misma si ids son iguales
  }

  agregarPregunta(): void {
    this.model.preguntas?.push(new Pregunta());
  }

  asignarTexto(pre: Pregunta, event: any): void {
    pre.texto = event.target.value as string;
    console.log(this.model);
  }

  eliminarPregunta(pregunta: Pregunta): void {
    this.model.preguntas = this.model.preguntas?.filter(
      (p) => pregunta.texto !== p.texto
    );
  }

  eliminarPreguntasVacias(): void {
    this.model.preguntas = this.model.preguntas?.filter(
      (p) => p.texto != null && p.texto.length > 0
    );
  }
}
