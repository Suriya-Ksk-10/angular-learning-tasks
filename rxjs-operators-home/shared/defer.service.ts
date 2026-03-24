import { Injectable } from '@angular/core';
import { Observable, defer, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DeferService {

  constructor() { }
  getRandomNumber(): Observable<number> {
    return defer(() => {
      const randomValue = Math.floor(Math.random() * 100);
      return of(randomValue);
    });
  }
}
