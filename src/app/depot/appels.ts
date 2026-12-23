import { signal } from '@angular/core';
import { charger } from '../stockage';

export const appels = signal(charger('appels', [
  { id: 1, organisation: 'Association Tech Faso', titre: 'Concours de programmation', type: 'Hackathon', description: 'Concours ouvert aux jeunes développeurs.' },
]));