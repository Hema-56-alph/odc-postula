import { Component, signal } from '@angular/core';
import { candidatures } from '../suivi/donnees';
import { charger, sauver } from '../stockage';

interface Evaluation {
    note: number;
    commentaire: string;
    decision: string;
}

@Component({
    selector: 'app-jury',
    templateUrl: './jury.html',
    styleUrl: './jury.scss',
})
export class Jury {
    candidatures = candidatures;
    evaluations = signal(charger<Record<number, Evaluation>>('evaluations', {}));

enregistrer(event: Event, id: number, note: string, commentaire: string, decision: string) {
    event.preventDefault();
    this.evaluations.update((tout) => ({
    ...tout,
    [id]: { note: Number(note), commentaire: commentaire.trim(), decision },
    }));
    sauver('evaluations', this.evaluations());
}
}