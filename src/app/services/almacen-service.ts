import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { Almacen } from '../models/almacen';

export interface AlmacenUbicacionDTO {
  ubicacion: string;
  cantidad: number;
}

export interface AlmacenTipoDTO {
  tipo: string;
  cantidad: number;
}

export interface AlmacenEstadoDTO {
  estado: string;
  cantidad: number;
}

@Injectable({
  providedIn: 'root',
})
export class AlmacenService {

  private baseUrl = 'https://backend-upc-deploy-2026-02-renderr.onrender.com/url/almacen';

  constructor(private http: HttpClient) {}

  registrarAlmacen(obj: Almacen): Observable<Almacen> {
    return this.http.post<Almacen>(this.baseUrl, obj);
  }

  listarAlmacenes(): Observable<Almacen[]> {
    return this.http.get<Almacen[]>(this.baseUrl);
  }

  consultaDinamica(
    nombre: string,
    tipo: number
  ): Observable<Almacen[]> {

    const params = new HttpParams()
      .set('nombre', nombre)
      .set('tipo', tipo);

    return this.http.get<Almacen[]>(
      this.baseUrl + '/consultaDinamica',
      { params }
    );
  }

  cantidadPorUbicacion(): Observable<AlmacenUbicacionDTO[]> {
    return this.http.get<AlmacenUbicacionDTO[]>(
      this.baseUrl + '/grafico/ubicacion'
    );
  }

  cantidadPorTipo(): Observable<AlmacenTipoDTO[]> {
    return this.http.get<AlmacenTipoDTO[]>(
      this.baseUrl + '/grafico/tipo'
    );
  }

  cantidadPorEstado(): Observable<AlmacenEstadoDTO[]> {
    return this.http.get<AlmacenEstadoDTO[]>(
      this.baseUrl + '/grafico/estado'
    );
  }

}