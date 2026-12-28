import { Routes } from '@angular/router';
import { Offres } from './offres/offres';
import { Candidatures } from './candidatures/candidatures';
import { Suivi } from './suivi/suivi';
import { Detail } from './detail/detail';
import { Depot } from './depot/depot';
import { Manager } from './manager/manager';
import { Recruteur } from './recruteur/recruteur';
import { Connexion } from './connexion/connexion';
import { gardePersonnel } from './connexion/auth';
import { Inscription } from './inscription/inscription';
import { Admin } from './admin/admin';
import { Accueil } from './features/accueil/accueil';
import { Jury } from './jury/jury';
import { Notifications } from './notifications/notifications';

export const routes: Routes = [
    { path: '', component: Accueil },
    { path: 'offres', component: Offres },
    { path: 'postuler', component: Candidatures },
    { path: 'suivi', component: Suivi },
    { path: 'offre/:id', component: Detail },
    { path: 'depot-appel', component: Depot },
    { path: 'connexion', component: Connexion },
    { path: 'manager', component: Manager, canActivate: [gardePersonnel] },
    { path: 'recruteur', component: Recruteur, canActivate: [gardePersonnel] },
    { path: 'jury', component: Jury, canActivate: [gardePersonnel] },
    { path: 'notifications', component: Notifications },
    { path: 'inscription', component: Inscription },
    { path: 'admin', component: Admin, canActivate: [gardePersonnel] },
];