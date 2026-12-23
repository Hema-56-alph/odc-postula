import { Component } from '@angular/core';
import {RouterLink} from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-suivi',
  styleUrl: './suivi.scss',
  templateUrl: './suivi.html',
})
export class Suivi {
  candidatures = [
    { id: 1, titre: 'Développement Full Stack', date: '02/12/2026', statut: 'Entretien planifié' },
    { id: 2, titre: 'Hackathon logiciel', date: '05/12/2026', statut: 'En examen' },
    { id: 3, titre: 'Objets connectés', date: '10/11/2026', statut: 'Non retenue' },
  ];
}