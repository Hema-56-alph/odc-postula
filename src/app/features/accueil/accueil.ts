import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { OFFRES } from '../../offres/donnees';

@Component({
  selector: 'app-accueil',
  imports: [RouterLink],
  templateUrl: './accueil.html',
  styleUrl: './accueil.scss',
})
export class Accueil {
  total = OFFRES.length;

  // nombre d'offres pour chaque type
  stats = [...new Set(OFFRES.map((o) => o.type))]
    .map((type) => ({ type, nombre: OFFRES.filter((o) => o.type === type).length }))
    .sort((a, b) => b.nombre - a.nombre);

  maximum = Math.max(1, ...this.stats.map((s) => s.nombre));
  structures = new Set(OFFRES.map((o) => o.structure)).size;
}