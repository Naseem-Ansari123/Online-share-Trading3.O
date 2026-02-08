import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class ClickTrackerService {

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  track(event: MouseEvent) {
    const token = localStorage.getItem('token');
    if (!token) return;

    this.http.post(
      'http://localhost:5000/api/click/track',
      {
        page: this.router.url,
        x: event.clientX,
        y: event.clientY
      },
      {
        headers: {
          Authorization: token
        }
      }
    ).subscribe();
  }
}
