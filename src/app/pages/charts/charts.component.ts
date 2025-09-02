import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { NavigationService } from '../../services/navigation.service';
import { HamburgerMenuComponent } from '../../components/hamburger-menu/hamburger-menu.component';

@Component({
  selector: 'app-charts',
  standalone: true,
  imports: [CommonModule, HamburgerMenuComponent],
  template: `
    <div class="container">
      <!-- Header -->
      <header class="header">
        <button class="back-button" (click)="goHome()">← Back</button>
        <h1>Charts</h1>
        <button class="menu-button" (click)="toggleMenu()">
          <div class="menu-icon">
            <div class="menu-line"></div>
            <div class="menu-line"></div>
            <div class="menu-line"></div>
          </div>
        </button>
      </header>

      <!-- Charts Content -->
      <div class="charts-content">
        <div class="time-selector">
          <button 
            *ngFor="let period of timePeriods" 
            class="time-button"
            [class.active]="selectedPeriod === period.value"
            (click)="selectPeriod(period.value)"
          >
            {{ period.label }}
          </button>
        </div>

        <div class="charts-placeholder">
          <div class="placeholder-icon">📊</div>
          <h3>Advanced Charts Coming Soon</h3>
          <p>
            Historical data visualization with multiple timeframes (1d, 1wk, 1mth, 1y) 
            will be available in the next update.
          </p>
          <p>
            For now, you can view individual stock charts by clicking on any company 
            from the main list.
          </p>
          <button class="browse-button" (click)="goHome()">
            Browse Stocks
          </button>
        </div>
      </div>
    </div>

    <!-- Hamburger Menu -->
    <app-hamburger-menu></app-hamburger-menu>
  `,
  styles: [`
    .charts-content {
      padding: 20px 16px;
    }

    .time-selector {
      display: flex;
      gap: 10px;
      margin-bottom: 30px;
      flex-wrap: wrap;
      justify-content: center;
    }

    .time-button {
      padding: 10px 20px;
      border: 2px solid #e9ecef;
      background-color: white;
      border-radius: 20px;
      cursor: pointer;
      font-size: 14px;
      font-weight: 600;
      color: #666666;
      transition: all 0.2s ease;
    }

    .time-button.active {
      border-color: #00c851;
      background-color: #00c851;
      color: white;
    }

    .time-button:hover:not(.active) {
      border-color: #00c851;
      color: #00c851;
    }

    .charts-placeholder {
      text-align: center;
      padding: 60px 20px;
    }

    .placeholder-icon {
      font-size: 64px;
      margin-bottom: 20px;
      opacity: 0.3;
    }

    .charts-placeholder h3 {
      font-size: 24px;
      color: #333333;
      margin-bottom: 15px;
    }

    .charts-placeholder p {
      font-size: 16px;
      color: #666666;
      line-height: 1.6;
      margin-bottom: 15px;
    }

    .browse-button {
      background-color: #00c851;
      color: white;
      border: none;
      padding: 12px 24px;
      border-radius: 6px;
      cursor: pointer;
      font-size: 16px;
      font-weight: 600;
      transition: background-color 0.2s ease;
      margin-top: 20px;
    }

    .browse-button:hover {
      background-color: #00a844;
    }
  `]
})
export class ChartsComponent implements OnInit {
  selectedPeriod = '1d';
  
  timePeriods = [
    { label: '1D', value: '1d' },
    { label: '1W', value: '1w' },
    { label: '1M', value: '1m' },
    { label: '1Y', value: '1y' }
  ];

  constructor(
    private navigationService: NavigationService,
    private router: Router
  ) {}

  ngOnInit(): void {
  }

  selectPeriod(period: string): void {
    this.selectedPeriod = period;
    // TODO: Implement chart data loading for different periods
  }

  goHome(): void {
    this.router.navigate(['/']);
  }

  toggleMenu(): void {
    this.navigationService.toggleMenu();
  }
}

