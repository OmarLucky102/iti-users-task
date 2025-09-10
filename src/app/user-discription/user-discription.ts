import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { UserService, User } from '../services/user';
import { Observable, switchMap, map } from 'rxjs';

@Component({
  selector: 'app-user-description',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './user-discription.html',
  styleUrl: './user-discription.css',
})
export class UserDescriptionComponent implements OnInit {
  user$!: Observable<User>;

  constructor(
    private route: ActivatedRoute,
    private userService: UserService
  ) {}

  ngOnInit(): void {
    this.user$ = this.route.paramMap.pipe(
      map((pm) => Number(pm.get('id'))),
      switchMap((id) => this.userService.getUserById(id))
    );
  }
}
