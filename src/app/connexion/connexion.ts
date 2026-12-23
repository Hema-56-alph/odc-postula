import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { connecte, connecter, deconnecter } from './auth';

@Component({
  selector: 'app-connexion',
  imports: [RouterLink],
  templateUrl: './connexion.html',
  styleUrl: './connexion.scss',
})
export class Connexion {
  connecte = connecte;
  deconnecter = deconnecter;
  erreur = signal(false);

  valider(event: Event, motDePasse: string) {
    event.preventDefault();
    this.erreur.set(!connecter(motDePasse));
  }
}

