import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-candidatures',
  templateUrl: './candidatures.html',
  styleUrl: './candidatures.scss',
})
export class Candidatures {
  etape = signal('choix');
  code = Math.floor(100000 + Math.random() * 900000).toString();
  erreur = signal(false);

  creerCompte(event: Event) {
    event.preventDefault();
    this.etape.set('formulaire');
  }

  valider(event: Event, saisie: string) {
    event.preventDefault();
    this.erreur.set(saisie !== this.code);
    if (saisie === this.code) {
      this.etape.set('formulaire');
    }
  }

  envoyer(event: Event) {
    event.preventDefault();
    this.etape.set('envoye');
  }
}