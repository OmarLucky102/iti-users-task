import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

export interface User {
  id: number;
  firstName?: string;
  lastName?: string;
  maidenName?: string;
  age?: number;
  gender?: string;
  email?: string;
  phone?: string;
  username?: string;
  password?: string;
  birthDate?: string;
  image?: string;
  bloodGroup?: string;
  height?: number;
  weight?: number;
  eyeColor?: string;
  ip?: string;
  macAddress?: string;
  university?: string;
  ein?: string;
  ssn?: string;
  userAgent?: string;
  role?: string;

  hair?: {
    color: string;
    type: string;
  };

  address?: {
    address: string;
    city: string;
    state: string;
    stateCode?: string;
    postalCode: string;
    coordinates?: {
      lat: number;
      lng: number;
    };
    country: string;
  };

  bank?: {
    cardExpire: string;
    cardNumber: string;
    cardType: string;
    currency: string;
    iban: string;
  };

  company?: {
    department: string;
    name: string;
    title: string;
    address?: {
      address: string;
      city: string;
      state: string;
      stateCode?: string;
      postalCode: string;
      coordinates?: {
        lat: number;
        lng: number;
      };
      country: string;
    };
  };

  crypto?: {
    coin: string;
    wallet: string;
    network: string;
  };
}

@Injectable({ providedIn: 'root' })
export class UserService {
  private base = 'http://localhost:3000/users'; // ✅ served by json-server

  constructor(private http: HttpClient) {}

  // Fetch all users
  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.base).pipe(
      map((users) =>
        users.map((u) => ({
          ...u,
          role: u.role || this.assignRandomRole(), // keep role if exists
        }))
      )
    );
  }

  // Fetch single user by ID
  getUserById(id: number): Observable<User> {
    return this.http.get<User>(`${this.base}/${id}`).pipe(
      map((u) => ({
        ...u,
        role: u.role || this.assignRandomRole(),
      }))
    );
  }

  // Assign a random role if not present
  private assignRandomRole(): string {
    const roles = ['admin', 'moderator', 'user'];
    return roles[Math.floor(Math.random() * roles.length)];
  }
}
