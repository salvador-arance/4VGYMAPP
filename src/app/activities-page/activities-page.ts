import { ActivityService } from './../services/activity-service';
import { Component, signal } from '@angular/core';
import { formatDate } from '@angular/common';
import { Icon } from '../icon/icon';
import { ActivityCard } from '../activity-card/activity-card';
import { ActivityModel } from '../models/ActivityModel';

@Component({
  imports: [Icon, ActivityCard],
  selector: 'app-activities-page',
  styleUrl: './activities-page.scss',
  templateUrl: './activities-page.html',
})
export class ActivitiesPage {
  meses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];

  bloques = [
    { inicio: '10:00', fin: '11:30' },
    { inicio: '13:30', fin: '15:00' },
    { inicio: '17:30', fin: '19:00' }
  ];

  fecha = signal(new Date());

  constructor(private activityService: ActivityService) {}

  ngOnInit() {
    this.cargarActividades();
  }

  cargarActividades() {
    this.activityService.cargarActividades(formatDate(this.fecha(), 'dd-MM-yyyy', 'en-US'));
  }

  buscarActividad(inicio: string): ActivityModel | undefined {
    return this.activityService.listarActividades().find(actividad => actividad.date_start.includes('T' + inicio));
  }

  cambiarFecha(fecha: Date) {
    this.fecha.set(fecha);
    this.cargarActividades();
  }

  diaAnterior() {
    let nuevaFecha = new Date(this.fecha());
    nuevaFecha.setDate(nuevaFecha.getDate() - 1);
    this.cambiarFecha(nuevaFecha);
  }

  diaSiguiente() {
    let nuevaFecha = new Date(this.fecha());
    this.cambiarFecha(nuevaFecha);
  }
}
