import { Component, Directive } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import Swal from 'sweetalert2';

import { commonService } from '../services/commonService';
import { Generic } from '../models/generic';

@Directive()
export abstract class CommonForm<E extends Generic, S extends commonService<E>> {
  titulo!: string;
  model!: E;
  error: any;
  protected redirect!: string;
  protected nombreModel!: string;

   //Constructor recibe e inyecta dependencias necesarias
  constructor(
    protected service: S, // servicio que maneja CRUD del modelo
    protected router: Router,  // permite redirigir a otra ruta
    protected route: ActivatedRoute // permite leer parámetros de la URL
  ) {}

  ngOnInit() {
    this.route.paramMap.subscribe((params) => {
      const idParam = params.get('id');
      if (!idParam) return;

      const id = Number(idParam);
      this.service.ver(id).subscribe(m => {
        this.model = m;
        this.titulo = 'Editar ' + this.nombreModel;
      });
    });
  }

  public crear(): void {
    this.service.crear(this.model).subscribe(
      (m) => {
        console.log(m);
        Swal.fire('Nuevo',`${this.nombreModel} ${m.nombre} creado`, 'success');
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

  public editar(): void {
    this.titulo = 'Editar Alumno';
    this.service.editar(this.model).subscribe(
      (m) => {
        console.log(m);
        Swal.fire('Editado',`${this.nombreModel} ${m.nombre} actualizado`, 'success');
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

//Esta clase es base para formularios (crear/editar) de entidades.
//Usa tipos genéricos (E, S) para que sirva con cualquier modelo (Alumno, Curso, etc.)