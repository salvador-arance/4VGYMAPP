import { Component, input, output, signal } from '@angular/core';
import { formatDate } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Icon } from '../icon/icon';
import { ActivityService } from '../services/activity-service';
import { ActivityTypeService } from '../services/activity-type-service';
import { MonitorService } from '../services/monitor-service';
import { ActivityModel } from '../models/ActivityModel';
import { ActivityNewModel } from '../models/ActivityNewModel';
import { ActivityTypeModel } from '../models/ActivityTypeModel';
import { MonitorModel } from '../models/MonitorModel';

@Component({
  imports: [ReactiveFormsModule, Icon],
  selector: 'app-activity-form',
  styleUrl: './activity-form.scss',
  templateUrl: './activity-form.html',
})
export class ActivityForm {

  fecha = input(new Date());
  inicio = input('');
  fin = input('');
  // si llega una actividad es que estamos editando
  actividad = input<ActivityModel>();
  cerrar = output();

  error = signal('');

  activityForm = new FormGroup({
    tipo: new FormControl('', Validators.required),
    monitor1: new FormControl('', Validators.required),
    monitor2: new FormControl('')
  });

  constructor(
    private activityService: ActivityService,
    private activityTypeService: ActivityTypeService,
    private monitorService: MonitorService
  ) {}

  ngOnInit() {
    this.activityTypeService.cargarTiposActividad();
    this.monitorService.cargarMonitores();

    let actividad = this.actividad();
    if (actividad) {
      this.activityForm.setValue({
        tipo: actividad.activity_type.id.toString(),
        monitor1: actividad.monitors[0].id.toString(),
        monitor2: actividad.monitors.length > 1 ? actividad.monitors[1].id.toString() : ''
      });
    }
  }

  listarTipos(): ActivityTypeModel[] {
    return this.activityTypeService.listarTiposActividad();
  }

  listarMonitores(): MonitorModel[] {
    return this.monitorService.listarMonitores();
  }

  // cuántos monitores necesita el tipo elegido (BodyPump 2, Spinning 1...)
  numeroMonitores(): number {
    let tipo = this.listarTipos().find(tipo => tipo.id == Number(this.activityForm.value.tipo));
    if (tipo) {
      return tipo['number-monitors'];
    }
    return 1;
  }

  guardar() {
    this.error.set('');
    let tipo = this.activityForm.value.tipo;
    let monitor1 = this.activityForm.value.monitor1;
    let monitor2 = this.activityForm.value.monitor2;

    if (!tipo) {
      this.error.set('Elige el tipo de actividad');
      return;
    }
    if (!monitor1 || (this.numeroMonitores() == 2 && !monitor2)) {
      this.error.set('Hay que elegir todos los monitores');
      return;
    }

    let monitores = [Number(monitor1)];
    if (this.numeroMonitores() == 2) {
      if (monitor1 == monitor2) {
        this.error.set('No se puede repetir el mismo monitor');
        return;
      }
      monitores.push(Number(monitor2));
    }

    // la API quiere las fechas así: 2026-12-13T10:00:00
    let dia = formatDate(this.fecha(), 'yyyy-MM-dd', 'en-US');
    let nuevaActividad = new ActivityNewModel(Number(tipo), monitores, dia + 'T' + this.inicio() + ':00', dia + 'T' + this.fin() + ':00');

    let actividad = this.actividad();
    if (actividad) {
      this.activityService.editarActividad(actividad.id, nuevaActividad).subscribe({
        next: () => this.cerrar.emit(),
        error: error => this.error.set(error.error.description)
      });
    } else {
      this.activityService.anadirActividad(nuevaActividad).subscribe({
        next: () => this.cerrar.emit(),
        error: error => this.error.set(error.error.description)
      });
    }
  }

  cancelar() {
    this.cerrar.emit();
  }
}

