import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { AsyncServiceService } from '../shared/async-service.service';
import { Item } from "./pipe-async.model";

@Component({
  selector: 'app-pipe-async',
  templateUrl: './pipe-async.component.html',
  styleUrls: ['./pipe-async.component.scss']
})
export class PipeAsyncComponent {
  items$!: Observable<Item[]>;
  constructor(private dataService: AsyncServiceService) {}
  ngOnInit() {
    this.items$ = this.dataService.getItems();
    this.items$.subscribe(data => console.log(data)); 
  }
}
