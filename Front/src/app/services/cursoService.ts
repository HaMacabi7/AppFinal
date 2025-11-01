import { Injectable } from '@angular/core';
import { Curso } from '../models/Curso';
import { commonService } from './commonService';
import { Observable } from 'rxjs';
import { Alumno } from '../models/Alumno';
import { Examen } from '../models/Examen';

@Injectable({
  providedIn: 'root',
})
export class cursoService extends commonService<Curso> {
  // URL base MSVC alumnos (puerto 8091)
  protected override baseEndpoint = 'http://localhost:8091/api/cursos';

  asignarAlumnos(curso: Curso, alumnos: Alumno[]): Observable<Curso> {
    return this.http.put<Curso>(
      `${this.baseEndpoint}/${curso.id}/asignar-alumnos`,
      alumnos,
      { headers: this.cabeceras }
    );
  }

  eliminarAlumno(curso: Curso, alumno: Alumno): Observable<Curso> {
    return this.http.put<Curso>(
      `${this.baseEndpoint}/${curso.id}/eliminar-alumno`,
      alumno,
      { headers: this.cabeceras }
    );
  }

  asignarExamenes(curso: Curso, examenes: Examen[]): Observable<Curso> {
    return this.http.put<Curso>(
      `${this.baseEndpoint}/${curso.id}/asignar-examenes`,
      examenes,
      { headers: this.cabeceras }
    );
  }

  eliminarExamen(curso: Curso, examen: Examen): Observable<Curso> {
    return this.http.put<Curso>(
      `${this.baseEndpoint}/${curso.id}/eliminar-examen`,
      examen,
      { headers: this.cabeceras }
    );
  }

  obtenerCursoPorAlumnoId(alumno: Alumno): Observable<Curso> {
    return this.http.get<Curso>(`${this.baseEndpoint}/alumno/${alumno.id}`);
  }
}
