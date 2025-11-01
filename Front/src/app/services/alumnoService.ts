import { Injectable } from '@angular/core';
import { Alumno } from '../models/Alumno';
import { commonService } from './commonService';
import { Observable } from 'rxjs';

//Para inyectar globalmente
@Injectable({
  providedIn: 'root',
})
export class alumnoService extends commonService<Alumno> {
  //URL base MSVC alumnos (puerto 8091 Gateway)
  protected override baseEndpoint = 'http://localhost:8091/api/alumnos';
  //protected override baseEndpoint = BASE_ENDPOINT + '/alumnos';

  //No necesita constructor: hereda el del padre (commonService) que recibe HttpClient

  //Métodos propios
  public crearConFoto(alumno: Alumno, archivo: File): Observable<Alumno> {
    const formData = new FormData();
    formData.append('archivo', archivo);
    formData.append('nombre', String(alumno.nombre ?? ''));
    formData.append('apellido', String(alumno.apellido ?? ''));
    formData.append('email', String(alumno.email ?? ''));

    return this.http.post<Alumno>(
      this.baseEndpoint + '/crear-con-foto',
      formData
    );
  }

  public editarConFoto(alumno: Alumno, archivo: File): Observable<Alumno> {
    const formData = new FormData();
    formData.append('archivo', archivo);
    formData.append('nombre', String(alumno.nombre ?? ''));
    formData.append('apellido', String(alumno.apellido ?? ''));
    formData.append('email', String(alumno.email ?? ''));

    return this.http.put<Alumno>(
      `${this.baseEndpoint}/editar-con-foto/${alumno.id}`,
      formData
    );
  }

  public filtrarPorNombre(nombre: string): Observable<Alumno[]> {
    return this.http.get<Alumno[]>(`${this.baseEndpoint}/filtrar/${nombre}`);
  }

  public filtrarPorNombreOApellido(texto: string) {
    return this.http.get<Alumno[]>(`${this.baseEndpoint}/filtrar/${texto}`);
  }
}

//Clase concreta extiende del servicio genérico y hereda sus métodos (listar, crear, editar, eliminar)
