import { Component } from '@angular/core';
import { DatePipe, UpperCasePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { candidatures } from './donnees';
import { StatutPipe } from './statut.pipe';

@Component({
  selector: 'app-suivi',
  imports: [RouterLink, DatePipe, UpperCasePipe, StatutPipe],
  templateUrl: './suivi.html',
  styleUrl: './suivi.scss',
})
export class Suivi {
  candidatures = candidatures;
  aujourdhui = new Date();
}