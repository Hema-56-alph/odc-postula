import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'statut' })
export class StatutPipe implements PipeTransform {
    transform(statut: string): string {
    const icones: Record<string, string> = {
        'Reçue': '📩',
        'En examen': '🔎',
        'Entretien planifié': '📅',
        'Retenue': '✅',
        'Non retenue': '❌',
    };
    return `${icones[statut] ?? ''} ${statut}`;
}
}