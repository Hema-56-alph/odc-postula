import { Routes } from '@angular/router';
import { Offres } from './offres/offres';
import { Candidatures } from './candidatures/candidatures';

export const routes: Routes = [
    { path: '', component: Offres },
    { path: 'postuler', component: Candidatures },
];