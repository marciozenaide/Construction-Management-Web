import { authGuard } from './core/auth/auth.guard';
import { Routes } from '@angular/router';

export const routes: Routes = [
  {path:'', redirectTo: 'obras', pathMatch: 'full'},
  {
    path: 'login',
    loadComponent: () => import('./features/auth/pages/login-page/login-page').then(m => m.LoginPage)
  },
  {
    path: 'obras',
    canActivate: [authGuard],
    loadComponent: () => import('./features/obras/pages/obras-page/obras-page').then(m => m.ObrasPage)
  },
   {
    path: 'trabalhadores',
    canActivate: [authGuard],
    loadComponent: () => import('./features/trabalhadores/pages/trabalhadores-page/trabalhadores-page').then(m => m.TrabalhadoresPage)
  },
   {
    path: 'tarefas',
    canActivate: [authGuard],
    loadComponent: () => import('./features/tarefas/pages/tarefas-page/tarefas-page').then(m => m.TarefasPage)
  }
];
