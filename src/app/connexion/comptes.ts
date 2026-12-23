import { signal } from '@angular/core';
import { charger, sauver } from '../stockage';

// Personnel connu d'avance : accepté automatiquement
const PERSONNEL = ['recruteur@odc.bf', '71000000'];

export const comptes = signal(charger('comptes', [
    { id: 'admin@odc.bf', nom: 'Administrateur', approuve: true },
    { id: '70000000', nom: 'Manager', approuve: true },
]));

export function normaliser(saisie: string) {
    return saisie.replaceAll(' ', '').replace('+226', '').toLowerCase();
}

export function estApprouve(saisie: string) {
    return comptes().some((c) => c.id === normaliser(saisie) && c.approuve);
}

export function demanderCompte(nom: string, saisie: string) {
    const id = normaliser(saisie);
    const existant = comptes().find((c) => c.id === id);
    if (existant) return existant.approuve;

    const approuve = PERSONNEL.includes(id);
    comptes.update((liste) => [...liste, { id, nom, approuve }]);
    sauver('comptes', comptes());
    return approuve;
}

export function approuver(id: string) {
    comptes.update((liste) => liste.map((c) => (c.id === id ? { ...c, approuve: true } : c)));
    sauver('comptes', comptes());
}

export function refuser(id: string) {
    comptes.update((liste) => liste.filter((c) => c.id !== id));
    sauver('comptes', comptes());
}