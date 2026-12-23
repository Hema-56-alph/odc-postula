import { inject, signal } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const connecte = signal(sessionStorage.getItem('personnel') === 'oui');

export function connecter(motDePasse: string) {
    if (motDePasse === 'odc2026') {
    sessionStorage.setItem('personnel', 'oui');
    connecte.set(true);
}
    return connecte();
}

export function deconnecter() {
    sessionStorage.removeItem('personnel');
    connecte.set(false);
}

export const gardePersonnel: CanActivateFn = () =>
    connecte() || inject(Router).createUrlTree(['/connexion']);
