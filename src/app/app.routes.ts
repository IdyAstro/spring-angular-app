import { Routes } from '@angular/router';
import { Actuality } from './models/actuality.model';
import { ActualityDetailsComponent } from './pages/actuality-details/actuality-details.component';
import { ActualityComponent } from './pages/actuality/actuality.component';

export const routes: Routes = [
    {
        path: '', loadComponent: () => import('./pages/accueil/accueil.component').then( m => m.AccueilComponent)
    },
    {
        path: 'services', loadComponent: () => import('./pages/services/services.component').then( m => m.ServicesComponent)
    },
    {
        path: 'produits', loadComponent: () => import('./pages/produits/produits.component').then( m => m.ProduitsComponent)
    },
    {
        path: 'experiences', loadComponent: () => import('./pages/experiences/experiences.component').then( m => m.ExperiencesComponent)
    },
    {
        path:"actuality",
        component:ActualityComponent
    },
    {
        path:'actuality/:id',
        component:ActualityDetailsComponent
    }
];
