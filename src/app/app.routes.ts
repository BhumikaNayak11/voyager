// app.routes.ts
import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { LandingComponent } from './features/landing/landing.component';
import { DestinationListComponent } from './features/destinations/destination-list/destination-list.component';
import { BookingComponent } from './features/booking/booking.component';
import { DashboardComponent } from './features/dashboard/dashboard.component';

export const routes: Routes = [
  {path:'',pathMatch:'full',component:LandingComponent  },
   {path:'home',component:LandingComponent},
  { path: 'destinations', component:DestinationListComponent },
    {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'signup',
    loadComponent: () =>
      import('./features/auth/register/register.component').then(m => m.RegisterComponent)
  },
  {
    path: 'booking',
    component:BookingComponent,
    // canActivate: [authGuard]
  },
  {
    path: 'dashboard',
    component:DashboardComponent,
    // canActivate: [authGuard]
  }
];
