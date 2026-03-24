import { Component, Inject } from '@angular/core';
import { MY_CUSTOM_TOKEN } from './injectionToken';

@Component({
  selector: 'app-injection-token',
  templateUrl: './injection-token.component.html',
  styleUrls: ['./injection-token.component.scss']
})
export class InjectionTokenComponent {
  constructor(@Inject(MY_CUSTOM_TOKEN) public customValue: string) { }
}
