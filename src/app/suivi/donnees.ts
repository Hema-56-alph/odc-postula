import { signal } from '@angular/core';

export const candidatures = signal([
    { id: 1, candidat: 'Monsieur xxx', titre: 'Développement Full Stack', date: '02/12/2026', statut: 'En examen' },
    { id: 2, candidat: 'Madame yyy', titre: 'Hackathon logiciel', date: '05/12/2026', statut: 'Reçue' },
]);