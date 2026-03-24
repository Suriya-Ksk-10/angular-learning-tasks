import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UserServiceService {

  getUsers(): string[] {
    return ['suriya', 'abilash', 'jagan'];
  }
}
