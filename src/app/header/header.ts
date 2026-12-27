import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  private router = inject(Router);
  ouvert = signal(false);

  basculer() {
    this.ouvert.update((valeur) => !valeur);
  }

  fermer() {
    this.ouvert.set(false);
  }

  chercher(event: Event, texte: string) {
    event.preventDefault();
    this.fermer();
    this.router.navigate(['/offres'], { queryParams: { q: texte.trim() || null } });
  }
}