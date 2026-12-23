import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-candidature',
  templateUrl: './candidatures.html',
  styleUrl: './candidatures.scss',
})
export class Candidature {
  envoye = signal(false);

  envoyer(event: Event) {
    event.preventDefault();
    this.envoye.set(true);
  }
}
