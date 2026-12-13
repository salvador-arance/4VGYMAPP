import { Component, signal } from '@angular/core';
import { Icon } from '../icon/icon';
import { MonitorCard } from '../monitor-card/monitor-card';
import { MonitorService } from '../services/monitor-service';
import { MonitorModel } from '../models/MonitorModel';

@Component({
  imports: [Icon, MonitorCard],
  selector: 'app-monitors-page',
  styleUrl: './monitors-page.scss',
  templateUrl: './monitors-page.html',
})

export class MonitorPage {
  busqueda = signal('');
  posicion = signal(0);

  constructor(private monitorService: MonitorService) {}

  ngOnInit() {
    this.monitorService.cargarMonitores();
  }

  listarMonitores(): MonitorModel[] {
    let texto = this.busqueda().toLowerCase();
    return this.monitorService.listarMonitores().filter(monitor=> monitor.name.toLowerCase().includes(texto));
  }

  // para que sólo se vean 3 monitores
  monitoresVisibles(): MonitorModel[] {
    return this.listarMonitores().slice(this.posicion(), this.posicion() + 3);
  }

  buscar(texto: string) {
    this.busqueda.set(texto);
    this.posicion.set(0);
  }

  anterior() {
    if (this.posicion() > 0) {
      this.posicion.set(this.posicion() - 1);
    }
  }

  siguiente() {
    if (this.posicion() + 3 < this.listarMonitores().length) {
      this.posicion.set(this.posicion() + 1);
    }
  }
}
