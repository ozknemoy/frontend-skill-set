import { Routes } from '@angular/router';
import Documents from './documents/documents';

export const routes: Routes = [
  {
    loadComponent: () => import('./document/document-viewer.component'),
    path: 'document/:id',
  },
  {
    path: 'documents',
    component: Documents,
  },
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'documents',
  },
];
