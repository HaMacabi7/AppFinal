import { Injectable } from '@angular/core';
import { commonService } from './commonService';
import { Examen } from '../models/Examen';
import { Observable } from 'rxjs';
import { Asignatura } from '../models/Asignatura';

@Injectable({
  providedIn: 'root',
})
export class examenService extends commonService<Examen> {
  // URL base MSVC alumnos (puerto 8091)
  protected override baseEndpoint = 'http://localhost:8091/api/examenes';

  //Obtener asignaturas
  public findAllAsignatura(): Observable<Asignatura[]> {
    return this.http.get<Asignatura[]>(`${this.baseEndpoint}/asignaturas`);
  }

  public filtrarPorNombre(nombre: string) : Observable<Examen[]> {
    return this.http.get<Examen[]>(`${this.baseEndpoint}/filtrar/${nombre}`);
  }
}
