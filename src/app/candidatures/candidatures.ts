import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { OFFRES } from '../offres/donnees';

@Component({
  selector: 'app-candidatures',
  templateUrl: './candidatures.html',
  styleUrl: './candidatures.scss',
})
export class Candidatures {
  private route = inject(ActivatedRoute);
  offre = OFFRES.find((o) => o.id === Number(this.route.snapshot.queryParamMap.get('offre')));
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