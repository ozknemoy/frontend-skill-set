import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    loadComponent: () => import('./typescript/typescript.component'),
    pathMatch: 'full',
    path: 'typescript',
  },
  {
    loadComponent: () => import('./angular/angular.component'),
    pathMatch: 'full',
    path: 'angular',
  },
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'typescript',
  },
];
