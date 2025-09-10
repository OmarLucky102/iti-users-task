import { Routes } from '@angular/router';
import { UsersComponent } from './user/user';
import { UserDescriptionComponent } from './user-discription/user-discription';

export const routes: Routes = [
  { path: '', component: UsersComponent },
  { path: 'user/:id', component: UserDescriptionComponent },
];
