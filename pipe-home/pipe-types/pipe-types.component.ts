import { Component } from '@angular/core';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-pipe-types',
  templateUrl: './pipe-types.component.html',
  styleUrls: ['./pipe-types.component.scss']
})
export class PipeTypesComponent {
  myDate: Date = new Date();
  data!: Observable<any>;
  user: { name: string; age: number; occupation: string };
  constructor() {
    this.user = {
      name: 'suriya',
      age: 24,
      occupation: 'Front end Developer',
    };
  }
}
