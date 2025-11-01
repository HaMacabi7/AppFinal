import { Component } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Alumno } from '../../models/Alumno';
import { alumnoService } from '../../services/alumnoService';
import { FormsModule } from '@angular/forms';
import Swal from 'sweetalert2';
import { MatPaginatorModule } from '@angular/material/paginator';
import { CommonForm } from '../common-form';

@Component({
  selector: 'app-alumnos-form',
  imports: [RouterLink, FormsModule],
  templateUrl: './alumnos-form.html',
  styleUrl: './alumnos-form.css',
})
//Clase concreta hereda lógica del formulario genérico
export class AlumnosForm extends CommonForm<Alumno, alumnoService> {
  override titulo = 'Crear Alumnos';

  private fotoSeleccionada: File | null = null;

  constructor(service: alumnoService, router: Router, route: ActivatedRoute) {
    // Llama constructor padre (CommonForm) pasando las dependencias
    super(service, router, route);
    this.model = new Alumno();
    //Define ruta a la que redirige después de guardar
    this.redirect = '/alumnos';
    this.nombreModel = Alumno.name;
  }

  public seleccionarFoto(event: Event): void {
    const input = event.target as HTMLInputElement;

    if (!input.files || input.files.length === 0) {
      this.fotoSeleccionada = null;
      return;
    }

    this.fotoSeleccionada = input.files[0];
    //console.info(this.fotoSeleccionada);
    if(this.fotoSeleccionada.type.indexOf('image')<0) {
       this.fotoSeleccionada = null;
       Swal.fire(
        'Error al seleccionar la foto', 
        'El archivo debe ser de ltipo imágen', 'error');
    }
  }

  public override crear(): void {
    if (!this.fotoSeleccionada) {
      super.crear();
    } else {
      this.service.crearConFoto(this.model, this.fotoSeleccionada).subscribe(
        (alumno) => {
          console.log(alumno);
          Swal.fire(
            'Nuevo',
            `${this.nombreModel} ${alumno.nombre} creado`,
            'success'
          );
          this.router.navigate([this.redirect]);
        },
        (err) => {
          if (err.status === 400) {
            this.error = err.error;
            console.log(this.error);
          }
        }
      );
    }
  }

   public override editar(): void {
    if (!this.fotoSeleccionada) {
      super.editar();
    } else {
      this.service.editarConFoto(this.model, this.fotoSeleccionada).subscribe(
        (alumno) => {
          console.log(alumno);
          Swal.fire(
            'Modificado',
            `${this.nombreModel} ${alumno.nombre} creado`,
            'success'
          );
          this.router.navigate([this.redirect]);
        },
        (err) => {
          if (err.status === 400) {
            this.error = err.error;
            console.log(this.error);
          }
        }
      );
    }
  }



}
//Este componente hereda lógica CRUD (crear, editar, validar, redirigir) desde CommonForm
