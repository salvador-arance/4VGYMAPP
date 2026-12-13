import { Component, input, output } from '@angular/core';
import { Icon } from '../icon/icon';
import { MonitorModel } from '../models/MonitorModel';

@Component({
  imports: [Icon],
  selector: 'app-monitor-card',
  styleUrl: './monitor-card.scss',
  templateUrl: './monitor-card.html',
})
export class MonitorCard {

  monitor = input.required<MonitorModel>();
  editar = output<MonitorModel>();
  borrar = output<MonitorModel>();

  pulsarEditar() {
    this.editar.emit(this.monitor());
  }

  pulsarBorrar() {
    this.borrar.emit(this.monitor());
  }
}
