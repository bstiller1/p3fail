import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'properties',
        pathMatch: 'full'
    },
    {
        path: 'properties',
        loadComponent: () => import('./pages/property-list/property-list.component').then(m => (m as any).PropertyListComponent || (m as any).default)
    },
    {
        path: 'properties/:id',
        loadComponent: () => import('./pages/property-detail/property-detail.component').then(m => (m as any).PropertyDetailComponent || (m as any).default)
    },
    {
        path: 'book-viewing',
        loadComponent: () => import('./pages/book-viewing/book-viewing.component').then(m => (m as any).BookViewingComponent || (m as any).default)
    },
    {
        path: '**',
        redirectTo: 'properties'
    }
];
