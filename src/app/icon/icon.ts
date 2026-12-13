import { Component, input } from '@angular/core';

export type IconName = 'arrows' | 'calendar' | 'trash' | 'edit' | 'plus' | 'prev' | 'next' | 'search' | 'person' | 'dumbbell';

@Component({
  imports: [],
  selector: 'app-icon',
  styleUrl: './icon.scss',
  templateUrl: './icon.html',
})
export class Icon {
  name = input.required<IconName>();
  size = input<number>(24);
}
