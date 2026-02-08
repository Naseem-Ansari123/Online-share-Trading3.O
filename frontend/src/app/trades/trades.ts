import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  standalone: true,
  selector: 'app-trades',
  imports: [FormsModule, CommonModule],
  templateUrl: './trades.html',
  styleUrl: './trades.css',
})
export class TradesComponent {

  symbol = '';
  qty = 0;
  price = 0;
  trades: any[] = [];

  constructor(private http: HttpClient) {
    this.loadTrades();
  }

  buy() {
    this.placeTrade('BUY');
  }

  sell() {
    this.placeTrade('SELL');
  }

  placeTrade(type: string) {
    this.http.post(
      'http://localhost:5000/api/trades',
      {
        symbol: this.symbol,
        qty: this.qty,
        price: this.price,
        type
      },
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      }
    ).subscribe(() => {
      this.loadTrades();
    });
  }

  loadTrades() {
    this.http.get<any[]>(
      'http://localhost:5000/api/trades',
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      }
    ).subscribe(res => this.trades = res);
  }
}
