import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { candidatures } from '../suivi/donnees';
import { sauver } from '../stockage';
import { notifier } from '../notifications/donnees';

@Component({
  selector: 'app-recruteur',
  imports: [RouterLink],
  templateUrl: './recruteur.html',
  styleUrl: './recruteur.scss',
})
export class Recruteur {
  candidatures = candidatures;
  statuts = ['Reçue', 'En examen', 'Entretien planifié', 'Retenue', 'Non retenue'];

  changer(id: number, statut: string) {
    this.candidatures.update((liste) => liste.map((c) => (c.id === id ? { ...c, statut } : c)));
    sauver('candidatures-v2', this.candidatures());

    const candidature = this.candidatures().find((c) => c.id === id);
    if (candidature) {
      notifier(`Candidature « ${candidature.titre} » : nouveau statut « ${statut} »`);
    }
  }
}