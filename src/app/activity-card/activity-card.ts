import { Component, input, output } from '@angular/core';
import { Icon } from '../icon/icon';
import { ActivityModel } from '../models/ActivityModel';

@Component({
  imports: [Icon],
  selector: 'app-activity-card',
  styleUrl: './activity-card.scss',
  templateUrl: './activity-card.html',
})
export class ActivityCard {
  inicio = input('');
  fin = input('');
  actividad = input<ActivityModel>();
  anadir = output();
  editar = output<ActivityModel>();
  borrar = output<ActivityModel>();

  rutaIcono(actividad: ActivityModel): string {
    return 'icons/' + actividad.activity_type.name.toLowerCase() + '.svg';
  }
}
