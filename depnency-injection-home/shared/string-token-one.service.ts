import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class StringTokenOneService {

  log(message: string) {
    console.log(`[Logger]: ${message}`);
  }
}
