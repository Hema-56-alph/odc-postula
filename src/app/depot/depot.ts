import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-depot',
  templateUrl: './depot.html',
  styleUrl: './depot.scss',
})
export class Depot {
  envoye = signal(false);

  envoyer(event: Event) {
    event.preventDefault();
    this.envoye.set(true);
  }
}