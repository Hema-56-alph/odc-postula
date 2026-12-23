import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { connecte, connecter, deconnecter } from './auth';
import { comptes, estApprouve } from './comptes';

@Component({
  selector: 'app-connexion',
  imports: [RouterLink],
  templateUrl: './connexion.html',
  styleUrl: './connexion.scss',
})
export class Connexion {
  connecte = connecte;
  deconnecter = deconnecter;
  erreur = signal('');
  oubli = signal(false);
  message = signal('');
  demandes = computed(() => comptes().filter((c) => !c.approuve).length);

  valider(event: Event, saisie: string, motDePasse: string) {
    event.preventDefault();
    const texte = saisie.trim();
    const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(texte);
    const numero = /^(\+226)?\d{8}$/.test(texte.replaceAll(' ', ''));

    if (!email && !numero) {
      this.erreur.set('Saisissez un e-mail ou un numéro à 8 chiffres.');
    } else if (!estApprouve(texte)) {
      this.erreur.set('Ce compte n’existe pas ou n’est pas encore accepté.');
    } else {
      this.erreur.set(connecter(motDePasse) ? '' : 'Mot de passe incorrect.');
    }
  }

  changerEcran(oubli: boolean) {
    this.oubli.set(oubli);
    this.erreur.set('');
    this.message.set('');
  }

  demander(event: Event) {
    event.preventDefault();
    this.message.set('Si un compte existe, un lien de réinitialisation sera envoyé (démonstration).');
  }

  autreCompte(nom: string) {
    this.erreur.set('La connexion avec ' + nom + ' sera disponible avec le back-end.');
  }
}