import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';


@Component({
  standalone: true,
  selector: 'app-dashboard',
  imports: [CommonModule, FormsModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent implements OnInit {

  balance = 0;
  trades: any[] = [];
  portfolio: any[] = [];

  symbol = '';
  quantity = 0;
  price = 0;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadDashboard();

  }

  loadDashboard() {
    this.http.get<any>('http://localhost:5000/api/trade/dashboard', {
      headers: { Authorization: localStorage.getItem('token') || '' }
    }).subscribe(res => {
      this.balance = res.balance;
      this.trades = [...res.trades];       // 🔥 force change detection
      this.portfolio = res.portfolio.map((p: any) => ({
        symbol: p.symbol,
        quantity: p.quantity,
        avgPrice: p.avgPrice,
        pnl: 0 // for now (no live price yet)
      }));
    });
  }

  buy() {
    if(!this.symbol || !this.quantity || !this.price) return alert("All fields required");
    this.http.post('http://localhost:5000/api/trade/buy', {
      symbol: this.symbol.toUpperCase(),
      quantity: this.quantity,
      price: this.price
    }, { headers: { Authorization: localStorage.getItem('token') || '' }})
    .subscribe(() => {
      this.symbol = '';
      this.quantity = 0;
      this.price = 0;
      this.loadDashboard();
    });
  }

  sellPrompt() {
    const symbol = prompt("Enter symbol to sell:");
    const qty = prompt("Enter quantity:");
    const price = prompt("Enter price:");
    if(!symbol || !qty || !price) return;
    this.http.post('http://localhost:5000/api/trade/sell', {
      symbol: symbol.toUpperCase(),
      quantity: Number(qty),
      price: Number(price)
    }, { headers: { Authorization: localStorage.getItem('token') || '' }})
    .subscribe(() => this.loadDashboard());
  }

}
