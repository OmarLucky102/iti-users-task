import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { UserService, User } from '../services/user';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './user.html',
})
export class UsersComponent implements OnInit {
  users$!: Observable<User[]>;

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.users$ = this.userService.getUsers();
  }

  getRoleColor(role: string | undefined): string {
    switch ((role || '').toLowerCase()) {
      case 'admin':
        return 'bg-red-500/90 text-white shadow';
      case 'moderator':
        return 'bg-yellow-400/90 text-black shadow';
      case 'user':
        return 'bg-green-500/90 text-white shadow';
      default:
        return 'bg-gray-400/90 text-white shadow';
    }
  }
}
