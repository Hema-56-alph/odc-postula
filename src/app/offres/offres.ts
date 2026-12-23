import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-offres',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './offres.html',
  styleUrl: './offres.css',
})
export class Offres {
  offres = [
    { id: 1, type: 'Formation', titre: 'Développement Full Stack', structure: 'École du code' },
    { id: 2, type: 'Hackathon', titre: 'Hackathon logiciel', structure: 'École du code' },
    { id: 3, type: 'Atelier', titre: 'Objets connectés', structure: 'Fablab Solidaire' },
    { id: 4, type: 'Incubation', titre: 'Du prototype à l’entreprise', structure: 'Orange Fab' },
  ];
}