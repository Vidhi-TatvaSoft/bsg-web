import { Routes } from '@angular/router';
import { LoginComponent } from './components/auth/login-component/login-component';
import { DashboardComponent } from './components/dashboard/dashboard.component/dashboard.component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent, title: "Login" },
  { path: 'dashboard', component: DashboardComponent, title: "Dashboard" },
  { path: '', redirectTo: '/login', pathMatch: 'full' }
];
