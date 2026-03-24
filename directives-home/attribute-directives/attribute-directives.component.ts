import { Component } from '@angular/core';

@Component({
  selector: 'app-attribute-directives',
  templateUrl: './attribute-directives.component.html',
  styleUrls: ['./attribute-directives.component.scss']
})
export class AttributeDirectivesComponent {
  progress: number = 25;
  isActive: boolean = false;
  username: string = '';
  clickActive() {
    this.isActive = !this.isActive;
  }
}
