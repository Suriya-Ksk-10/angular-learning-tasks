import { Component } from '@angular/core';
import { LoginService } from '../shared/login.service';

@Component({
  selector: 'app-component-injector',
  templateUrl: './component-injector.component.html',
  styleUrls: ['./component-injector.component.scss'],
  providers: [LoginService],
})
export class ComponentInjectorComponent {
  constructor(private loggingService: LoginService) { }
  logMessage() {
    this.loggingService.log('This is a log message from MessageComponent');
  
  }
}
