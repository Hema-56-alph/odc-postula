import { computed, signal } from '@angular/core';
import { charger, sauver } from '../stockage';

export interface Notification {
  id: number;
  message: string;
  date: string;
  lu: boolean;
}

export const notifications = signal(charger<Notification[]>('notifications', []));

export const nonLues = computed(() => notifications().filter((n) => !n.lu).length);

export function notifier(message: string) {
  const nouvelle = { id: Date.now(), message, date: new Date().toLocaleString('fr-FR'), lu: false };
  notifications.update((liste) => [nouvelle, ...liste]);
  sauver('notifications', notifications());
}

export function marquerLue(id: number) {
  notifications.update((liste) => liste.map((n) => (n.id === id ? { ...n, lu: true } : n)));
  sauver('notifications', notifications());
}

// Met à jour la cloche quand un autre onglet ajoute une notification
addEventListener('storage', (event) => {
  if (event.key === 'notifications') {
    notifications.set(charger<Notification[]>('notifications', []));
  }
});
