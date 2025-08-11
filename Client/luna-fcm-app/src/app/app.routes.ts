import { Routes } from '@angular/router';
import { AppComponent } from './app';
import { LoginComponent } from './login/login';
import { CountdownComponent } from './countdown/countdown';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'count', component: CountdownComponent },
  
];