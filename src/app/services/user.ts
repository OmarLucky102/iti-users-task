import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

export interface User {
  id: number;
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  phone: string;
  birthDate: string;
  image: string;
  role?: string;
}

@Injectable({ providedIn: 'root' })
export class UserService {
  constructor(private http: HttpClient) {}

  getUsers(): Observable<User[]> {
    return this.http.get<User[]>('assets/users.json').pipe(
      map((users) =>
        users.map((u) => ({
          ...u,
          role: this.assignRandomRole(),
        }))
      )
    );
  }

  private assignRandomRole(): string {
    const roles = ['admin', 'moderator', 'user'];
    return roles[Math.floor(Math.random() * roles.length)];
  }
}
