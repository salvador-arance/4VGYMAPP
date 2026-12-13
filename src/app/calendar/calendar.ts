import { Component, input, output, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-calendar',
  styleUrl: './calendar.scss',
  templateUrl: './calendar.html',
})
export class Calendar {

  fecha = input(new Date());
  aplicar = output<Date>();

  meses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
  diasSemana = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

  // mes y año que se están viendo
  mes = signal(0);
  anio = signal(0);
  // día pulsado (todavía sin darle a Apply)
  diaElegido = signal(new Date());

  // se ejecuta cada vez que cambia la fecha que llega del padre (también al pulsar « »)
  ngOnChanges() {
    this.reiniciar();
  }

  reiniciar() {
    this.diaElegido.set(this.fecha());
    this.mes.set(this.fecha().getMonth());
    this.anio.set(this.fecha().getFullYear());
  }

  // días que se pintan: semanas completas de domingo a sábado
  dias(): Date[] {
    let dias: Date[] = [];
    let primerDia = new Date(this.anio(), this.mes(), 1);
    let ultimoDia = new Date(this.anio(), this.mes() + 1, 0).getDate();
    // empezamos en el domingo de la primera semana (puede ser del mes anterior)
    let i = 1 - primerDia.getDay();
    while (i <= ultimoDia || dias.length % 7 != 0) {
      dias.push(new Date(this.anio(), this.mes(), i));
      i++;
    }
    return dias;
  }

  mesAnterior() {
    let fecha = new Date(this.anio(), this.mes() - 1, 1);
    this.mes.set(fecha.getMonth());
    this.anio.set(fecha.getFullYear());
  }

  mesSiguiente() {
    let fecha = new Date(this.anio(), this.mes() + 1, 1);
    this.mes.set(fecha.getMonth());
    this.anio.set(fecha.getFullYear());
  }

  elegirDia(dia: Date) {
    this.diaElegido.set(dia);
    this.mes.set(dia.getMonth());
    this.anio.set(dia.getFullYear());
  }

  esOtroMes(dia: Date): boolean {
    return dia.getMonth() != this.mes();
  }

  esElegido(dia: Date): boolean {
    return dia.toDateString() == this.diaElegido().toDateString();
  }

  cancelar() {
    this.reiniciar();
  }

  pulsarAplicar() {
    this.aplicar.emit(this.diaElegido());
  }
}
