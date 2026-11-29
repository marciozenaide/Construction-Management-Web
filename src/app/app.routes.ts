import { ObrasPage } from './features/obras/pages/obras-page/obras-page';
import { Routes } from '@angular/router';

export const routes: Routes = [
  {path:'', redirectTo: 'obras', pathMatch: 'full'},
  {
    path: 'obras',
    loadComponent: () => import('./features/obras/pages/obras-page/obras-page').then(m => m.ObrasPage)
  }
];
