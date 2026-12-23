import { Routes } from '@angular/router';
import { Offres } from './offres/offres';
import { Candidatures } from './candidatures/candidatures';
import { Suivi } from './suivi/suivi';
import { Detail } from './detail/detail';
import { Header } from './header/header';
import { Footer } from './footer/footer';
import { Depot } from './depot/depot';
import { Manager } from './manager/manager';

export const routes: Routes = [
    { path: '', component: Offres },
    { path: 'postuler', component: Candidatures },
    { path: 'suivi', component: Suivi },
    { path: 'offre/:id', component: Detail },
    { path: 'header', component: Header },
    { path: 'footer', component: Footer },
    { path: 'depot-appel', component: Depot },
    { path: 'manager', component: Manager }
];