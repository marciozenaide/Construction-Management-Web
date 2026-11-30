import { ObrasPage } from './features/obras/pages/obras-page/obras-page';
import { Routes } from '@angular/router';

export const routes: Routes = [
  {path:'', redirectTo: 'obras', pathMatch: 'full'},
  {
    path: 'obras',
    loadComponent: () => import('./features/obras/pages/obras-page/obras-page').then(m => m.ObrasPage)
  },
   {
    path: 'trabalhadores',
    loadComponent: () => import('./features/trabalhadores/pages/trabalhadores-page/trabalhadores-page').then(m => m.TrabalhadoresPage)
  },
   {
    path: 'tarefas',
    loadComponent: () => import('./features/tarefas/pages/tarefas-page/tarefas-page').then(m => m.TarefasPage)
  }
];
