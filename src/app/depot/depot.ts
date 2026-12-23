import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { appels } from './appels';
import { sauver } from '../stockage';

@Component({
  selector: 'app-depot',
  imports: [RouterLink],
  templateUrl: './depot.html',
  styleUrl: './depot.scss',
})
export class Depot {
  envoye = signal(false);

  envoyer(event: Event) {
    event.preventDefault();
    const donnees = new FormData(event.target as HTMLFormElement);
    const appel = {
      id: Date.now(),
      organisation: String(donnees.get('organisation')),
      titre: String(donnees.get('titre')),
      type: String(donnees.get('type')),
      description: String(donnees.get('description')),
    };
    appels.update((liste) => [...liste, appel]);
    sauver('appels', appels());
    this.envoye.set(true);
  }
}