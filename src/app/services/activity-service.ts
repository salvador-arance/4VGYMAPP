import { API_URL } from './../app.config';
import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ActivityModel } from '../models/ActivityModel';
import { ActivityNewModel } from '../models/ActivityNewModel';

@Injectable({
  providedIn: 'root'
})
export class ActivityService {
  private apiUrl = API_URL + '/activities';
  private actividades = signal<ActivityModel[]>([]);

  constructor(private http: HttpClient) {}

  getActividades(fecha: string): Observable<ActivityModel[]> {
    return this.http.get<ActivityModel[]>(this.apiUrl + '?date=' + fecha);
  }

  cargarActividades(fecha: string) {
    this.getActividades(fecha).subscribe({
      next: lista => this.actividades.set(lista),
      error: error => console.error('Error al cargar las actividades', error)
    });
  }

  listarActividades(): ActivityModel[] {
    return this.actividades();
  }

  anadirActividad(actividad: ActivityNewModel): Observable<ActivityModel> {
    return this.http.post<ActivityModel>(this.apiUrl, actividad);
  }

  editarActividad(id: number, actividad: ActivityNewModel): Observable<ActivityModel> {
    return this.http.put<ActivityModel>(this.apiUrl + '/' + id, actividad);
  }

  borrarActividad(id: number): Observable<ActivityModel> {
    return this.http.delete<ActivityModel>(this.apiUrl + '/' + id);
  }
}
