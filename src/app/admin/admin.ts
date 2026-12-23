import { Component, computed } from '@angular/core';
import { approuver, comptes, refuser } from '../connexion/comptes';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.html',
  styleUrl: './admin.scss',
})
export class Admin {
  attente = computed(() => comptes().filter((c) => !c.approuve));
  approuver = approuver;
  refuser = refuser;
}
