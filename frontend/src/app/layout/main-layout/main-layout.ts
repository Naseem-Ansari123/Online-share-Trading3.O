import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from '../navbar/navbar';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
@Component({
  standalone: true,
  selector: 'app-main-layout',
  imports: [RouterOutlet, NavbarComponent,FormsModule,CommonModule],
  template: `
    <app-navbar></app-navbar>
    <div class="page">
      <router-outlet></router-outlet>
    </div>
  `,
  styles: [`
    .page {
      padding: 24px;
      margin-top: 0px;
      background: #f8f8fc;
      min-height: calc(100vh - 60px);
    }
  `]
})
export class MainLayoutComponent {}
