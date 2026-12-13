import { Component, signal } from '@angular/core';
import { formatDate } from '@angular/common';
import { Icon } from '../icon/icon';
import { Calendar } from '../calendar/calendar';
import { ActivityCard } from '../activity-card/activity-card';
import { ActivityForm } from '../activity-form/activity-form';
import { ActivityService } from '../services/activity-service';
import { ActivityModel } from '../models/ActivityModel';

@Component({
  imports: [Icon, Calendar, ActivityCard, ActivityForm],
  selector: 'app-activities-page',
  styleUrl: './activities-page.scss',
  templateUrl: './activities-page.html',
})
export class ActivitiesPage {

  meses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];

  // los 3 bloques fijos que tiene cada día
  bloques = [
    { inicio: '10:00', fin: '11:30' },
    { inicio: '13:30', fin: '15:00' },
    { inicio: '17:30', fin: '19:00' }
  ];

  fecha = signal(new Date());

  mostrarFormulario = signal(false);
  bloqueElegido = signal({ inicio: '', fin: '' });
  actividadEditando = signal<ActivityModel | undefined>(undefined);

  constructor(private activityService: ActivityService) {}

  ngOnInit() {
    this.cargarActividades();
  }

  cargarActividades() {
    // la API quiere la fecha en formato dd-MM-yyyy
    this.activityService.cargarActividades(formatDate(this.fecha(), 'dd-MM-yyyy', 'en-US'));
  }

  // busca si hay alguna actividad que empiece a la hora del bloque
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
    nuevaFecha.setDate(nuevaFecha.getDate() + 1);
    this.cambiarFecha(nuevaFecha);
  }

  nuevaActividad(bloque: { inicio: string, fin: string }) {
    this.bloqueElegido.set(bloque);
    this.actividadEditando.set(undefined);
    this.mostrarFormulario.set(true);
  }

  editarActividad(bloque: { inicio: string, fin: string }, actividad: ActivityModel) {
    this.bloqueElegido.set(bloque);
    this.actividadEditando.set(actividad);
    this.mostrarFormulario.set(true);
  }

  cerrarFormulario() {
    this.mostrarFormulario.set(false);
    this.cargarActividades();
  }

  borrarActividad(actividad: ActivityModel) {
    if (!confirm('¿Seguro que quieres borrar la actividad de ' + actividad.activity_type.name + '?')) {
      return;
    }
    this.activityService.borrarActividad(actividad.id).subscribe({
      next: () => this.cargarActividades(),
      error: () => alert('Error al borrar la actividad')
    });
  }
}
