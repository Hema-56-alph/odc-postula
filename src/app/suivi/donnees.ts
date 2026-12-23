import { signal } from '@angular/core';
import { charger } from '../stockage';

export const candidatures = signal(charger('candidatures-v2', [
    { id: 1, candidat: 'Monsieur XX', titre: 'Développement Full Stack', date: '02/12/2026', statut: 'En examen' },
    { id: 2, candidat: 'Madame YY', titre: 'Hackathon logiciel', date: '05/12/2026', statut: 'Reçue' },
]));