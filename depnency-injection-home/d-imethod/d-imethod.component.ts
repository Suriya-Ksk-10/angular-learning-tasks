import { Component } from '@angular/core';
import { UserServiceService } from '../shared/user-service.service';

@Component({
  selector: 'app-d-imethod',
  templateUrl: './d-imethod.component.html',
  styleUrls: ['./d-imethod.component.scss']
})
export class DIMethodComponent {
  users!: string[];
  constructor(private userService: UserServiceService) {
    this.users = this.userService.getUsers();
  }
}
