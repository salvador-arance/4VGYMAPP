import { Component, input, output, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Icon } from '../icon/icon';
import { MonitorService } from '../services/monitor-service';
import { MonitorModel } from '../models/MonitorModel';

@Component({
  imports: [ReactiveFormsModule, Icon],
  selector: 'app-monitor-form',
  styleUrl: './monitor-form.scss',
  templateUrl: './monitor-form.html',
})
export class MonitorForm {
  monitor = input<MonitorModel | null>(null);
  cerrar = output();

  errorApi = signal('');

  monitorForm = new FormGroup({
    name: new FormControl('', Validators.required),
    email: new FormControl('', [Validators.required, Validators.email]),
    phone: new FormControl('', Validators.required)
  });

  constructor(private monitorService: MonitorService) {}

  get name() {
    return this.monitorForm.get('name');
  }

  get email() {
    return this.monitorForm.get('email');
  }

  get phone() {
    return this.monitorForm.get('phone');
  }

  ngOnInit() {
    let monitor = this.monitor();
    if (monitor) {
      this.monitorForm.setValue({
        name: monitor.name,
        email: monitor.email,
        phone: monitor.phone
      });
    }
  }

  guardar() {
    if (this.monitorForm.invalid) {
      this.monitorForm.markAllAsTouched();
      return;
    }

    let name = this.monitorForm.value.name!;
    let email = this.monitorForm.value.email!;
    let phone = this.monitorForm.value.phone!;
    let monitor = this.monitor();

    if (monitor) {
      let monitorEditado = new MonitorModel(monitor.id, name, email, phone, monitor.photo);
      this.monitorService.editarMonitor(monitorEditado).subscribe({
        next: () => this.cerrar.emit(),
        error: error => this.errorApi.set(error.error.description)
      });
    } else {
      let monitorNuevo = new MonitorModel(0, name, email, phone);
      this.monitorService.anadirMonitor(monitorNuevo).subscribe({
        next: () => this.cerrar.emit(),
        error: error => this.errorApi.set(error.error.description)
      });
    }
  }

  cancelar() {
    this.cerrar.emit();
  }
}
