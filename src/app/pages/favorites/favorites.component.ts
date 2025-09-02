import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FavoritesService } from '../../services/favorites.service';
import { StockService } from '../../services/stock.service';
import { NavigationService } from '../../services/navigation.service';
import { HamburgerMenuComponent } from '../../components/hamburger-menu/hamburger-menu.component';
import { Stock } from '../../models/stock.model';

@Component({
  selector: 'app-favorites',
  standalone: true,
  imports: [CommonModule, HamburgerMenuComponent],
  template: `
    <div class="container">
      <!-- Header -->
      <header class="header">
        <button class="back-button" (click)="goHome()">← Back</button>
        <h1>Favorites</h1>
        <button class="menu-button" (click)="toggleMenu()">
          <div class="menu-icon">
            <div class="menu-line"></div>
            <div class="menu-line"></div>
            <div class="menu-line"></div>
          </div>
        </button>
      </header>

      <!-- Favorites Content -->
      <div class="favorites-content">
        <div *ngIf="loading" class="loading-container">
          <div class="loading-text">Loading your favorites...</div>
          <div class="loading-spinner"></div>
        </div>

        <div *ngIf="!loading && favoriteStocks.length === 0" class="empty-state">
          <div class="empty-icon">⭐</div>
          <h3>No Favorites Yet</h3>
          <p>Add stocks to your favorites to see them here.</p>
          <button class="browse-button" (click)="goHome()">Browse Stocks</button>
        </div>

        <div *ngIf="!loading && favoriteStocks.length > 0" class="favorites-list">
          <h2 class="section-title">Your Favorite Stocks ({{ favoriteStocks.length }})</h2>
          
          <div 
            *ngFor="let stock of favoriteStocks" 
            class="stock-card"
            (click)="viewStockDetail(stock.id)"
          >
            <div class="stock-info">
              <div class="stock-name">{{ stock.name }}</div>
              <div class="stock-ticker">{{ stock.ticker }}</div>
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
            </div>
            <button 
              class="remove-favorite"
              (click)="removeFavorite(stock.id, $event)"
              title="Remove from favorites"
            >
              ✕
            </button>
          </div>

          <div class="favorites-actions">
            <button class="clear-all-button" (click)="clearAllFavorites()">
              Clear All Favorites
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Hamburger Menu -->
    <app-hamburger-menu></app-hamburger-menu>
  `,
  styles: [`
    .favorites-content {
      padding: 20px 16px;
    }

    .empty-state {
      text-align: center;
      padding: 60px 20px;
    }

    .empty-icon {
      font-size: 64px;
      margin-bottom: 20px;
      opacity: 0.3;
    }

    .empty-state h3 {
      font-size: 24px;
      color: #333333;
      margin-bottom: 10px;
    }

    .empty-state p {
      font-size: 16px;
      color: #666666;
      margin-bottom: 30px;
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
    }

    .browse-button:hover {
      background-color: #00a844;
    }

    .favorites-list {
      padding: 0;
    }

    .stock-card {
      position: relative;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 20px;
      border-bottom: 1px solid #f5f5f5;
      cursor: pointer;
      transition: background-color 0.2s ease;
    }

    .stock-card:hover {
      background-color: #fafafa;
    }

    .remove-favorite {
      position: absolute;
      top: 10px;
      right: 10px;
      background: #ff3547;
      color: white;
      border: none;
      border-radius: 50%;
      width: 24px;
      height: 24px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      font-size: 12px;
      opacity: 0.7;
      transition: opacity 0.2s ease;
    }

    .remove-favorite:hover {
      opacity: 1;
    }

    .favorites-actions {
      margin-top: 30px;
      text-align: center;
    }

    .clear-all-button {
      background-color: #dc3545;
      color: white;
      border: none;
      padding: 10px 20px;
      border-radius: 6px;
      cursor: pointer;
      font-size: 14px;
      transition: background-color 0.2s ease;
    }

    .clear-all-button:hover {
      background-color: #c82333;
    }
  `]
})
export class FavoritesComponent implements OnInit {
  favoriteStocks: Stock[] = [];
  loading = true;

  constructor(
    private favoritesService: FavoritesService,
    private stockService: StockService,
    private navigationService: NavigationService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadFavorites();
  }

  loadFavorites(): void {
    this.loading = true;
    const favoriteIds = this.favoritesService.getFavorites();
    
    if (favoriteIds.length === 0) {
      this.favoriteStocks = [];
      this.loading = false;
      return;
    }

    // Get all stocks and filter favorites
    this.stockService.getStocks().subscribe({
      next: (allStocks) => {
        this.favoriteStocks = allStocks.filter(stock => 
          favoriteIds.includes(stock.id)
        );
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading favorite stocks:', error);
        this.loading = false;
      }
    });
  }

  removeFavorite(stockId: string, event: Event): void {
    event.stopPropagation();
    this.favoritesService.removeFromFavorites(stockId);
    this.loadFavorites();
  }

  clearAllFavorites(): void {
    if (confirm('Are you sure you want to remove all favorites?')) {
      this.favoritesService.clearAllFavorites();
      this.favoriteStocks = [];
    }
  }

  viewStockDetail(stockId: string): void {
    this.router.navigate(['/stock', stockId]);
  }

  goHome(): void {
    this.router.navigate(['/']);
  }

  toggleMenu(): void {
    this.navigationService.toggleMenu();
  }
}

