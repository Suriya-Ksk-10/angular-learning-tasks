import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class StringTokentwoService {

  log(message: string) {
    console.log(`[Special Logger]: ${message}`);
  }
}
