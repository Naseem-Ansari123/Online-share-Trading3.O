import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  standalone: true,
  selector: 'app-portfolio',
  imports: [CommonModule, FormsModule],
  templateUrl: './portfolio.html',
  styleUrl: './portfolio.css'
})
export class PortfolioComponent implements OnInit {

  portfolio: any[] = [];
  error = '';

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadPortfolio();
  }

  loadPortfolio() {
    this.http.get<any>('http://localhost:5000/api/portfolio', {
      headers: { Authorization: localStorage.getItem('token') || '' }
    }).subscribe({
      next: res => this.portfolio = res,
      error: err => this.error = err.error?.message || 'Error loading portfolio'
    });
  }
}
