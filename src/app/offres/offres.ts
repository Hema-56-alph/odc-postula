import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { OFFRES } from './donnees';

@Component({
  selector: 'app-offres',
  imports: [RouterLink],
  templateUrl: './offres.html',
  styleUrl: './offres.css',
})
export class Offres {
  offres = OFFRES;
}