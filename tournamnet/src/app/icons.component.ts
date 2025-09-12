import { Component, Input } from '@angular/core';
import { FontAwesomeModule, SizeProp } from '@fortawesome/angular-fontawesome';
import {
  faCrown,
  faFire,
  IconDefinition,
  faCircleExclamation,
} from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-icons',
  imports: [FontAwesomeModule],
  template: ` <fa-icon [icon]="getIcon()" [size]="size" [class]="color"> </fa-icon> `,
})
export class IconsComponent {
  @Input() name: string = 'fail';
  @Input() size: SizeProp = '1x';
  @Input() color: string = 'text-gray-500';

  private icons: Record<string, IconDefinition> = {
    fail: faCircleExclamation,
    crown: faCrown,
    fire: faFire,
  };

  getIcon(): IconDefinition {
    return this.icons[this.name] || this.icons['fail'];
  }
}
