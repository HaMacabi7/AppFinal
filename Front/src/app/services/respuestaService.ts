import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Respuesta } from '../models/Respuesta';
import { Observable } from 'rxjs';
import { Alumno } from '../models/Alumno';
import { Examen } from '../models/Examen';

@Injectable({
  providedIn: 'root',
})
export class respuestaService {
  private cabececeras: HttpHeaders = new HttpHeaders({
    'Content-Type': 'application/json',
  });
  private baseEndpoint = 'http://localhost:8091/api/respuestas';

  constructor(private http: HttpClient) {}

  crear(respuestas: Respuesta[]): Observable<Respuesta[]> {
    return this.http.post<Respuesta[]>(this.baseEndpoint, respuestas, {
      headers: this.cabececeras,
    });
  }

  obtenerRespuestasPorAlumnoPorExamen(alumno: Alumno, examen: Examen): Observable<Respuesta[]> {
    return this.http.get<Respuesta[]>(`${this.baseEndpoint}/alumno/${alumno.id}/examen/${examen.id}`);
  }
}
