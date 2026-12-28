import { Component } from '@angular/core';
import { appels } from '../depot/appels';
import { OFFRES } from '../offres/donnees';
import { sauver } from '../stockage';
import { notifier } from '../notifications/donnees';

@Component({
  selector: 'app-manager',
  templateUrl: './manager.html',
  styleUrl: './manager.scss',
})
export class Manager {
  appels = appels;
  offres = OFFRES;

  valider(id: number) {
    const appel = this.appels().find((a) => a.id === id);
    if (appel) {
      this.offres.push({
        id: Date.now(),
        type: appel.type,
        titre: appel.titre,
        structure: appel.organisation,
        description: appel.description,
        externe: true,
      });
      sauver('offres', this.offres);
      notifier(`Nouvelle offre publiée : « ${appel.titre} » (${appel.type})`);
      this.rejeter(id);
    }
  }

  rejeter(id: number) {
    this.appels.update((liste) => liste.filter((a) => a.id !== id));
    sauver('appels', this.appels());
  }
}