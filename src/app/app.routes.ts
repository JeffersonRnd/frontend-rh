import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { adminGuard } from './guards/admin.guard';
import { LayoutComponent } from './pages/layout/layout.component';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { TipoHabitacionComponent } from './pages/tipo-habitacion/tipo-habitacion.component';
import { HabitacionComponent } from './pages/habitacion/habitacion.component';
import { HuespedComponent } from './pages/huesped/huesped.component';
import { ReservaComponent } from './pages/reserva/reserva.component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  {
    path: 'pages', component: LayoutComponent, canActivate: [authGuard],
    children: [
      { path: 'tipo-habitacion', component: TipoHabitacionComponent },
      { path: 'habitacion', component: HabitacionComponent },
      { path: 'huesped', component: HuespedComponent, canActivate: [adminGuard] },
      { path: 'reserva', component: ReservaComponent },
      { path: '', redirectTo: 'reserva', pathMatch: 'full' }
    ]
  },
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: '**', redirectTo: 'login' }
];
