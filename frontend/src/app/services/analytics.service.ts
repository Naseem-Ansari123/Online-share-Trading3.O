import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";

@Injectable({ providedIn: "root" })
export class AnalyticsService {
  api = "http://localhost:5000/api/analytics";

  constructor(private http: HttpClient) {}

  track(page: string, event: MouseEvent) {
    this.http.post(this.api, {
      page,
      x: event.clientX,
      y: event.clientY
    }, {
      headers: { Authorization: localStorage.getItem("token")! }
    }).subscribe();
  }
}
