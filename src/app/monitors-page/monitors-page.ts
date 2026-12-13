import { Component, signal } from '@angular/core';
import { Icon } from '../icon/icon';
import { MonitorCard } from '../monitor-card/monitor-card';
import { MonitorForm } from '../monitor-form/monitor-form';
import { MonitorService } from '../services/monitor-service';
import { MonitorModel } from '../models/MonitorModel';

@Component({
  imports: [Icon, MonitorCard, MonitorForm],
  selector: 'app-monitors-page',
  styleUrl: './monitors-page.scss',
  templateUrl: './monitors-page.html',
})
export class MonitorsPage {

  busqueda = signal('');
  posicion = signal(0);

  mostrarFormulario = signal(false);
  monitorEditando = signal<MonitorModel | null>(null);

  constructor(private monitorService: MonitorService) {}

  ngOnInit() {
    this.monitorService.cargarMonitores();
  }

  listarMonitores(): MonitorModel[] {
    let texto = this.busqueda().toLowerCase();
    return this.monitorService.listarMonitores().filter(monitor => monitor.name.toLowerCase().includes(texto));
  }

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

  nuevoMonitor() {
    this.monitorEditando.set(null);
    this.mostrarFormulario.set(true);
  }

  editarMonitor(monitor: MonitorModel) {
    this.monitorEditando.set(monitor);
    this.mostrarFormulario.set(true);
  }

  cerrarFormulario() {
    this.mostrarFormulario.set(false);
    this.monitorService.cargarMonitores();
  }

  borrarMonitor(monitor: MonitorModel) {
    if (!confirm('¿Seguro que quieres borrar a ' + monitor.name + '?')) {
      return;
    }
    this.monitorService.borrarMonitor(monitor.id).subscribe({
      next: () => {
        this.posicion.set(0);
        this.monitorService.cargarMonitores();
      },
      error: error => {
        if (error.error.code == 13) {
          alert('No se puede borrar a ' + monitor.name + ' porque tiene actividades asignadas');
        } else {
          alert('Error al borrar el monitor');
        }
      }
    });
  }
}
