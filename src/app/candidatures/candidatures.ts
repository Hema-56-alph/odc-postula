import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-candidature',
  templateUrl: './candidature.html',
  styleUrl: './candidature.css',
})
export class Candidature {
  code = Math.floor(100000 + Math.random() * 900000).toString();
  acces = signal(false);
  erreur = signal(false);
  envoye = signal(false);

  valider(event: Event, saisie: string) {
    event.preventDefault();
    this.acces.set(saisie === this.code);
    this.erreur.set(saisie !== this.code);
  }

  envoyer(event: Event) {
    event.preventDefault();
    this.envoye.set(true);
  }
}