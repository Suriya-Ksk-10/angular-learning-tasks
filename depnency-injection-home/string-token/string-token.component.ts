import { Component, Inject } from '@angular/core';
import { StringTokenOneService } from '../shared/string-token-one.service';

@Component({
  selector: 'app-string-token',
  templateUrl: './string-token.component.html',
  styleUrls: ['./string-token.component.scss']
})
export class StringTokenComponent {
  constructor(@Inject('StringTokenService') private loggerService: StringTokenOneService) {}

  logMessage() {
    this.loggerService.log('Hello from LoggerComponent');
  }
}
