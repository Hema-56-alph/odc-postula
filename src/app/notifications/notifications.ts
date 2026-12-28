import { Component } from '@angular/core';
import { marquerLue, notifications } from './donnees';

@Component({
  selector: 'app-notifications',
  templateUrl: './notifications.html',
  styleUrl: './notifications.scss',
})
export class Notifications {
  notifications = notifications;
  marquerLue = marquerLue;
}
