import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { StockService } from '../../services/stock.service';
import { NavigationService } from '../../services/navigation.service';
import { FavoritesService } from '../../services/favorites.service';
import { HamburgerMenuComponent } from '../../components/hamburger-menu/hamburger-menu.component';
import { Stock } from '../../models/stock.model';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, FormsModule, HamburgerMenuComponent],
  template: `
    <div class="container">
      <!-- Header -->
      <header class="header">
        <button class="back-button" (click)="goHome()">← Back</button>
        <h1>Search</h1>
        <button class="menu-button" (click)="toggleMenu()">
          <div class="menu-icon">
            <div class="menu-line"></div>
            <div class="menu-line"></div>
            <div class="menu-line"></div>
          </div>
        </button>
      </header>

      <!-- Search Content -->
      <div class="search-content">
        <div class="search-box">
          <div class="search-input-container">
            <input 
              type="text" 
              class="search-input"
              placeholder="Search by company name or ticker (e.g., Apple, AAPL)"
              [(ngModel)]="searchQuery"
              (input)="onSearchChange()"
              #searchInput
            >
            <button 
              class="clear-search" 
              *ngIf="searchQuery" 
              (click)="clearSearch()"
            >
              ✕
            </button>
          </div>
        </div>

        <div *ngIf="!searchQuery" class="search-suggestions">
          <h3>Popular Searches</h3>
          <div class="suggestion-tags">
            <span 
              *ngFor="let suggestion of popularSearches" 
              class="suggestion-tag"
              (click)="searchFor(suggestion)"
            >
              {{ suggestion }}
            </span>
          </div>
        </div>

        <div *ngIf="searchQuery && searchResults.length === 0 && !searching" class="no-results">
          <div class="no-results-icon">🔍</div>
          <h3>No Results Found</h3>
          <p>No stocks found for "{{ searchQuery }}"</p>
          <p>Try searching by company name or ticker symbol.</p>
        </div>

        <div *ngIf="searching" class="loading-container">
          <div class="loading-spinner"></div>
          <div class="loading-text">Searching...</div>
        </div>

        <div *ngIf="searchResults.length > 0" class="search-results">
          <h3>Search Results ({{ searchResults.length }})</h3>
          
          <div 
            *ngFor="let stock of searchResults" 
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
    </div>

    <!-- Hamburger Menu -->
    <app-hamburger-menu></app-hamburger-menu>
  `,
  styles: [`
    .search-content {
      padding: 20px 16px;
    }

    .search-box {
      margin-bottom: 30px;
    }

    .search-input-container {
      position: relative;
      display: flex;
      align-items: center;
    }

    .search-input {
      width: 100%;
      padding: 15px 20px;
      font-size: 16px;
      border: 2px solid #e9ecef;
      border-radius: 8px;
      outline: none;
      transition: border-color 0.2s ease;
    }

    .search-input:focus {
      border-color: #00c851;
    }

    .clear-search {
      position: absolute;
      right: 15px;
      background: none;
      border: none;
      font-size: 18px;
      color: #999999;
      cursor: pointer;
      padding: 5px;
      border-radius: 50%;
      transition: background-color 0.2s ease;
    }

    .clear-search:hover {
      background-color: #f8f9fa;
    }

    .search-suggestions h3 {
      font-size: 18px;
      color: #333333;
      margin-bottom: 15px;
    }

    .suggestion-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
    }

    .suggestion-tag {
      padding: 8px 16px;
      background-color: #f8f9fa;
      border: 1px solid #e9ecef;
      border-radius: 20px;
      cursor: pointer;
      font-size: 14px;
      color: #333333;
      transition: all 0.2s ease;
    }

    .suggestion-tag:hover {
      background-color: #00c851;
      color: white;
      border-color: #00c851;
    }

    .no-results {
      text-align: center;
      padding: 60px 20px;
    }

    .no-results-icon {
      font-size: 64px;
      margin-bottom: 20px;
      opacity: 0.3;
    }

    .no-results h3 {
      font-size: 24px;
      color: #333333;
      margin-bottom: 10px;
    }

    .no-results p {
      font-size: 16px;
      color: #666666;
      margin-bottom: 10px;
    }

    .search-results h3 {
      font-size: 18px;
      color: #333333;
      margin-bottom: 20px;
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

    .favorite-button {
      position: absolute;
      top: 10px;
      right: 10px;
      background: none;
      border: none;
      font-size: 20px;
      cursor: pointer;
      color: #ccc;
      transition: color 0.2s ease;
    }

    .favorite-button.favorited {
      color: #ffc107;
    }

    .favorite-button:hover {
      color: #ffc107;
    }

    .loading-container {
      text-align: center;
      padding: 40px 20px;
    }

    .loading-spinner {
      width: 40px;
      height: 40px;
      border: 4px solid #f3f3f3;
      border-top: 4px solid #00c851;
      border-radius: 50%;
      animation: spin 1s linear infinite;
      margin: 0 auto 20px;
    }

    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    .loading-text {
      font-size: 16px;
      color: #666666;
    }
  `]
})
export class SearchComponent implements OnInit {
  searchQuery = '';
  searchResults: Stock[] = [];
  allStocks: Stock[] = [];
  searching = false;
  
  popularSearches = ['Apple', 'Google', 'Tesla', 'Microsoft', 'Amazon', 'NVDA', 'META'];

  constructor(
    private stockService: StockService,
    private navigationService: NavigationService,
    private favoritesService: FavoritesService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadAllStocks();
  }

  loadAllStocks(): void {
    this.stockService.getStocks().subscribe({
      next: (stocks) => {
        this.allStocks = stocks;
      },
      error: (error) => {
        console.error('Error loading stocks:', error);
      }
    });
  }

  onSearchChange(): void {
    if (!this.searchQuery.trim()) {
      this.searchResults = [];
      return;
    }

    this.searching = true;
    
    // Simulate search delay for better UX
    setTimeout(() => {
      this.performSearch();
      this.searching = false;
    }, 300);
  }

  performSearch(): void {
    const query = this.searchQuery.toLowerCase().trim();
    
    this.searchResults = this.allStocks.filter(stock =>
      stock.name.toLowerCase().includes(query) ||
      stock.ticker.toLowerCase().includes(query)
    );
  }

  searchFor(term: string): void {
    this.searchQuery = term;
    this.onSearchChange();
  }

  clearSearch(): void {
    this.searchQuery = '';
    this.searchResults = [];
  }

  viewStockDetail(stockId: string): void {
    this.router.navigate(['/stock', stockId]);
  }

  toggleFavorite(stockId: string, event: Event): void {
    event.stopPropagation();
    this.favoritesService.toggleFavorite(stockId);
  }

  isFavorite(stockId: string): boolean {
    return this.favoritesService.isFavorite(stockId);
  }

  goHome(): void {
    this.router.navigate(['/']);
  }

  toggleMenu(): void {
    this.navigationService.toggleMenu();
  }
}

