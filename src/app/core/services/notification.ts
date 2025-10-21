import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { NotificationData } from '../../shared/models/api.models';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private http = inject(HttpClient);
  private readonly apiUrl = 'http://127.0.0.1:3000/api';

  sendNotification(notification: NotificationData) {
    return this.http.post(`${this.apiUrl}/v1/notifications/send`, notification);
  }
}
