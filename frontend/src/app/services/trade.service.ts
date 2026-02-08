import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";

@Injectable({ providedIn: "root" })
export class TradeService {
  api = "http://localhost:5000/api/trades";

  constructor(private http: HttpClient) {}

  placeTrade(trade: any) {
    return this.http.post(this.api, trade, {
      headers: { Authorization: localStorage.getItem("token")! }
    });
  }

  getTrades() {
    return this.http.get(this.api, {
      headers: { Authorization: localStorage.getItem("token")! }
    });
  }
}
