import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { demanderCompte } from '../connexion/comptes';

@Component({
  selector: 'app-inscription',
  imports: [RouterLink],
  templateUrl: './inscription.html',
  styleUrl: './inscription.scss',
})
export class Inscription {
  message = signal('');

  envoyer(event: Event, nom: string, contact: string) {
    event.preventDefault();
    const texte = contact.trim();
    const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(texte);
    const numero = /^(\+226)?\d{8}$/.test(texte.replaceAll(' ', ''));

    if (!email && !numero) {
      this.message.set('Saisissez un e-mail ou un numéro à 8 chiffres.');
    } else if (demanderCompte(nom, texte)) {
      this.message.set('Compte accepté. Vous pouvez vous connecter.');
    } else {
      this.message.set('Demande envoyée. L’administrateur doit l’accepter.');
    }
  }
}