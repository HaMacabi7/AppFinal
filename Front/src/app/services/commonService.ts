import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Generic } from '../models/generic';
import { Injectable } from '@angular/core';

//Patrón de servicio genérico base para servicios concretos (AlumnosService, etc.)
@Injectable()
export abstract class commonService<E extends Generic> { //Hereda del modelo base

  //Endpoint base del recurso (lo define la subclase)
  protected baseEndpoint!: string;

  //Cabeceras comunes para JSON
  protected cabeceras: HttpHeaders = new HttpHeaders({
    'Content-Type': 'application/json',
  });

  //Inyección cliente HTTP Angular
  constructor(protected http: HttpClient) {}

  // ---- CRUD genérico ----(asíncrono)
  public listar(): Observable<E[]> {
    return this.http.get<E[]>(this.baseEndpoint);
  }

  //Método lista alumnos (u otra entidad) con paginación
  public listarPaginas(page: string, size: string): Observable<any> {
    //Se construyen params
    const params = new HttpParams()
    .set(`page`, page)
    .set(`size`, size);

    return this.http.get<any>(`${this.baseEndpoint}/pagina`, {
      params: params,
    });
  }

  public ver(id: number): Observable<E> {
    return this.http.get<E>(`${this.baseEndpoint}/${id}`);
  }

  public crear(e: E): Observable<E> {
    return this.http.post<E>(this.baseEndpoint, e, {
      headers: this.cabeceras,
    });
  }

  public editar(e: E): Observable<E> {
    return this.http.put<E>(`${this.baseEndpoint}/${e.id}`, e, {
      headers: this.cabeceras,
    });
  }

  public eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseEndpoint}/${id}`);
  }
}
