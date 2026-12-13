import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ActivityTypeModel } from '../models/ActivityTypeModel';
import { API_URL } from '../app.config';

@Injectable({
  providedIn: 'root'
})
export class ActivityTypeService {

  private apiUrl = API_URL + '/activity-types';

  private tiposActividad = signal<ActivityTypeModel[]>([]);

  constructor(private http: HttpClient) {}

  getTiposActividad(): Observable<ActivityTypeModel[]> {
    return this.http.get<ActivityTypeModel[]>(this.apiUrl);
  }

  cargarTiposActividad() {
    this.getTiposActividad().subscribe({
      next: lista => this.tiposActividad.set(lista),
      error: error => console.error('Error al cargar los tipos de actividad', error)
    });
  }

  listarTiposActividad(): ActivityTypeModel[] {
    return this.tiposActividad();
  }
}
