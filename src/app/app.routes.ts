import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => 
            import('./alumnos/alumnos.component').then(m => m.AlumnosComponent)
    },
    {
        path: '**',
        redirectTo: ''
    }
];
