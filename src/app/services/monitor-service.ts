import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MonitorModel } from '../models/MonitorModel';
import { API_URL } from '../app.config';

@Injectable({
  providedIn: 'root'
})
export class MonitorService {
  private apiUrl = API_URL + '/monitors';
  private monitores = signal<MonitorModel[]>([]);

  constructor(private http: HttpClient) {}

  getMonitores(): Observable<MonitorModel[]> {
    return this.http.get<MonitorModel[]>(this.apiUrl);
  }

  cargarMonitores() {
    this.getMonitores().subscribe({
      next: lista => this.monitores.set(lista),
      error: error => console.error('Error al cargar los monitores', error)
    });
  }

  listarMonitores(): MonitorModel[] {
    return this.monitores();
  }

  anadirMonitor(monitor: MonitorModel): Observable<MonitorModel> {
    return this.http.post<MonitorModel>(this.apiUrl, monitor);
  }

  editarMonitor(monitor: MonitorModel): Observable<MonitorModel>{
    return this.http.put<MonitorModel>(this.apiUrl + '/' + monitor.id, monitor);
  }

  borrarMonitor(id: number): Observable<MonitorModel> {
    return this.http.delete<MonitorModel>(this.apiUrl + '/' + id);
  }
}
