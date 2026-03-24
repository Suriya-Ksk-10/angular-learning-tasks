import { Component } from '@angular/core';

@Component({
  selector: 'app-structural-directives',
  templateUrl: './structural-directives.component.html',
  styleUrls: ['./structural-directives.component.scss']
})
export class StructuralDirectivesComponent {
  showElement: boolean = true;
  items: string[] = ['Item 1', 'Item 2', 'Item 3'];
  condition: string = 'B';
  logInputValue(value: string): void {
    console.log('Input value:', value);
  }
}
