import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { StockService } from '../../services/stock.service';
import { NavigationService } from '../../services/navigation.service';
import { FavoritesService } from '../../services/favorites.service';
import { HamburgerMenuComponent } from '../hamburger-menu/hamburger-menu.component';
import { Stock } from '../../models/stock.model';

@Component({
  selector: 'app-stock-list',
  standalone: true,
  imports: [CommonModule, HamburgerMenuComponent],
  template: `
    <div class="container">
      <!-- Header -->
      <header class="header">
        <h1>Stocks</h1>
        <button class="menu-button" (click)="toggleMenu()">
          <div class="menu-icon">
            <div class="menu-line"></div>
            <div class="menu-line"></div>
            <div class="menu-line"></div>
          </div>
        </button>
      </header>

      <!-- Public Stocks Section -->
      <h2 class="section-title">Public Stocks</h2>

      <!-- Stock List -->
      <div class="stock-list">
        <!-- Loading State -->
        <div *ngIf="loading" class="loading-container">
          <div class="loading-text">Loading real-time stock data...</div>
          <div class="loading-spinner"></div>
        </div>

        <!-- Error State -->
        <div *ngIf="error && !loading" class="error-container">
          <div class="error-text">{{ error }}</div>
          <button class="retry-button" (click)="retryLoad()">Retry</button>
        </div>

        <!-- Stock Cards -->
        <div 
          *ngFor="let stock of stocks" 
          class="stock-card"
          [class.loading]="stock.isLoading"
          (click)="viewStockDetail(stock.id)"
        >
          <div class="stock-info">
            <div class="stock-name">{{ stock.name }}</div>
            <div class="stock-ticker">{{ stock.ticker }}</div>
            <div *ngIf="stock.lastUpdated" class="last-updated">
              Updated: {{ stock.lastUpdated | date:'short' }}
            </div>
          </div>
          <div class="stock-price-info">
            <div class="stock-price">
              <span *ngIf="stock.price > 0">\${{ stock.price | number:'1.2-2' }}</span>
              <span *ngIf="stock.price === 0" class="no-data">N/A</span>
            </div>
            <div 
              class="stock-change"
              [class.negative]="stock.change < 0"
              [class.positive]="stock.change > 0"
              *ngIf="stock.change !== 0"
            >
              {{ stock.change >= 0 ? '+' : '' }}{{ stock.change | number:'1.2-2' }}
              ({{ stock.changePercent | number:'1.2-2' }}%)
            </div>
            <div *ngIf="stock.change === 0" class="no-change">--</div>
          </div>
          <button 
            class="favorite-button"
            [class.favorited]="isFavorite(stock.id)"
            (click)="toggleFavorite(stock.id, $event)"
            title="{{ isFavorite(stock.id) ? 'Remove from favorites' : 'Add to favorites' }}"
          >
            {{ isFavorite(stock.id) ? '★' : '☆' }}
          </button>
        </div>


      </div>
    </div>

    <!-- Hamburger Menu -->
    <app-hamburger-menu></app-hamburger-menu>
  `
})
export class StockListComponent implements OnInit {
  stocks: Stock[] = [];
  loading = false;
  error: string | null = null;

  constructor(
    private stockService: StockService,
    private navigationService: NavigationService,
    private favoritesService: FavoritesService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadStocks();
  }

  loadStocks(): void {
    this.loading = true;
    this.error = null;
    
    this.stockService.getStocks().subscribe({
      next: (stocks) => {
        this.stocks = stocks;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading stocks:', error);
        this.error = 'Failed to load stock data. Please check your internet connection and try again.';
        this.loading = false;
      }
    });
  }



  retryLoad(): void {
    this.loadStocks();
  }

  viewStockDetail(stockId: string): void {
    if (!this.loading) {
      this.router.navigate(['/stock', stockId]);
    }
  }



  toggleFavorite(stockId: string, event: Event): void {
    event.stopPropagation();
    this.favoritesService.toggleFavorite(stockId);
  }

  isFavorite(stockId: string): boolean {
    return this.favoritesService.isFavorite(stockId);
  }

  toggleMenu(): void {
    this.navigationService.toggleMenu();
  }
}
