import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { MainLayoutComponent } from './layout/main-layout/main-layout';

export const routes: Routes = [

  // 🌍 PUBLIC PAGES (NO LOGIN)
  {
    path: '',
    loadComponent: () =>
      import('./public/home/home')
        .then(m => m.HomeComponent)
  },

  {
    path: 'login',
    loadComponent: () =>
      import('./auth/login/login')
        .then(m => m.LoginComponent)
  },
  {
    path: 'signup',
    loadComponent: () =>
      import('./auth/signup/signup')
        .then(m => m.SignupComponent)
  },

  // 🔐 PROTECTED USER AREA
  {
    path: '',
    component: MainLayoutComponent,
    canActivate: [authGuard],
    children: [
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./dashboard/dashboard')
            .then(m => m.DashboardComponent)
      },

      {
        path: 'profile',
        loadComponent: () =>
          import('./profile/profile')
            .then(m => m.Profile)
      },
      {
    path: 'documentation',
    loadComponent: () =>
      import('./public/documentation/documentation')
        .then(m => m.Documentation)
  }
    ]
  },

  // ❌ FALLBACK
  {
    path: '**',
    redirectTo: ''
  }
];
