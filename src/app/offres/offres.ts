import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { OFFRES } from './donnees';

@Component({
  selector: 'app-offres',
  imports: [RouterLink],
  templateUrl: './offres.html',
  styleUrl: './offres.css',
})
export class Offres {
  private parametres = toSignal(inject(ActivatedRoute).queryParamMap);

  recherche = computed(() => this.parametres()?.get('q') ?? '');

  offres = computed(() => {
    const texte = this.recherche().toLowerCase();
    return OFFRES.filter((o) =>
      `${o.titre} ${o.type} ${o.structure}`.toLowerCase().includes(texte),
    );
  });
}