import { Component, signal, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './navbar/navbar';
// import { User } from './user/user';
import { UsersComponent } from './user/user';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, UsersComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class App {
  protected readonly title = signal('usersUi');
}
