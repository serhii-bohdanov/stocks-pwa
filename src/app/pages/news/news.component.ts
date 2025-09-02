import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { NavigationService } from '../../services/navigation.service';
import { HamburgerMenuComponent } from '../../components/hamburger-menu/hamburger-menu.component';

interface NewsItem {
  id: string;
  title: string;
  summary: string;
  source: string;
  timestamp: Date;
  category: string;
  relatedStocks: string[];
}

@Component({
  selector: 'app-news',
  standalone: true,
  imports: [CommonModule, HamburgerMenuComponent],
  template: `
    <div class="container">
      <!-- Header -->
      <header class="header">
        <button class="back-button" (click)="goHome()">← Back</button>
        <h1>News</h1>
        <button class="menu-button" (click)="toggleMenu()">
          <div class="menu-icon">
            <div class="menu-line"></div>
            <div class="menu-line"></div>
            <div class="menu-line"></div>
          </div>
        </button>
      </header>

      <!-- News Content -->
      <div class="news-content">
        <div class="news-filters">
          <button 
            *ngFor="let category of categories" 
            class="filter-button"
            [class.active]="selectedCategory === category.value"
            (click)="selectCategory(category.value)"
          >
            {{ category.label }}
          </button>
        </div>

        <div *ngIf="loading" class="loading-container">
          <div class="loading-spinner"></div>
          <div class="loading-text">Loading latest news...</div>
        </div>

        <div *ngIf="!loading" class="news-list">
          <div 
            *ngFor="let article of filteredNews" 
            class="news-card"
            (click)="openArticle(article)"
          >
            <div class="news-header">
              <span class="news-category">{{ article.category }}</span>
              <span class="news-time">{{ getTimeAgo(article.timestamp) }}</span>
            </div>
            <h3 class="news-title">{{ article.title }}</h3>
            <p class="news-summary">{{ article.summary }}</p>
            <div class="news-footer">
              <span class="news-source">{{ article.source }}</span>
              <div class="related-stocks" *ngIf="article.relatedStocks.length > 0">
                <span 
                  *ngFor="let stock of article.relatedStocks" 
                  class="stock-tag"
                >
                  {{ stock }}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div *ngIf="!loading && filteredNews.length === 0" class="no-news">
          <div class="no-news-icon">📰</div>
          <h3>No News Available</h3>
          <p>No news articles found for the selected category.</p>
        </div>
      </div>
    </div>

    <!-- Hamburger Menu -->
    <app-hamburger-menu></app-hamburger-menu>
  `,
  styles: [`
    .news-content {
      padding: 20px 16px;
    }

    .news-filters {
      display: flex;
      gap: 10px;
      margin-bottom: 20px;
      overflow-x: auto;
      padding-bottom: 10px;
    }

    .filter-button {
      padding: 8px 16px;
      border: 2px solid #e9ecef;
      background-color: white;
      border-radius: 20px;
      cursor: pointer;
      font-size: 14px;
      font-weight: 600;
      color: #666666;
      white-space: nowrap;
      transition: all 0.2s ease;
    }

    .filter-button.active {
      border-color: #00c851;
      background-color: #00c851;
      color: white;
    }

    .filter-button:hover:not(.active) {
      border-color: #00c851;
      color: #00c851;
    }

    .news-list {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }

    .news-card {
      padding: 20px;
      background-color: #ffffff;
      border: 1px solid #e9ecef;
      border-radius: 8px;
      cursor: pointer;
      transition: all 0.2s ease;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }

    .news-card:hover {
      box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
      transform: translateY(-2px);
    }

    .news-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 10px;
    }

    .news-category {
      background-color: #00c851;
      color: white;
      padding: 4px 8px;
      border-radius: 12px;
      font-size: 12px;
      font-weight: 600;
      text-transform: uppercase;
    }

    .news-time {
      font-size: 12px;
      color: #999999;
    }

    .news-title {
      font-size: 18px;
      font-weight: 600;
      color: #333333;
      margin-bottom: 10px;
      line-height: 1.4;
    }

    .news-summary {
      font-size: 14px;
      color: #666666;
      line-height: 1.5;
      margin-bottom: 15px;
    }

    .news-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .news-source {
      font-size: 12px;
      color: #999999;
      font-weight: 600;
    }

    .related-stocks {
      display: flex;
      gap: 5px;
    }

    .stock-tag {
      background-color: #f8f9fa;
      color: #666666;
      padding: 2px 6px;
      border-radius: 8px;
      font-size: 10px;
      font-weight: 600;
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

    .no-news {
      text-align: center;
      padding: 60px 20px;
    }

    .no-news-icon {
      font-size: 64px;
      margin-bottom: 20px;
      opacity: 0.3;
    }

    .no-news h3 {
      font-size: 24px;
      color: #333333;
      margin-bottom: 10px;
    }

    .no-news p {
      font-size: 16px;
      color: #666666;
    }
  `]
})
export class NewsComponent implements OnInit {
  loading = true;
  selectedCategory = 'all';
  
  categories = [
    { label: 'All', value: 'all' },
    { label: 'Markets', value: 'markets' },
    { label: 'Tech', value: 'tech' },
    { label: 'Earnings', value: 'earnings' },
    { label: 'IPO', value: 'ipo' }
  ];

  mockNews: NewsItem[] = [
    {
      id: '1',
      title: 'Tech Stocks Rally as AI Investment Continues',
      summary: 'Major technology companies see significant gains as artificial intelligence investments drive market optimism.',
      source: 'Financial Times',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
      category: 'tech',
      relatedStocks: ['GOOGL', 'MSFT', 'NVDA']
    },
    {
      id: '2',
      title: 'Apple Reports Strong Quarterly Earnings',
      summary: 'Apple exceeds analyst expectations with robust iPhone sales and services revenue growth.',
      source: 'Reuters',
      timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
      category: 'earnings',
      relatedStocks: ['AAPL']
    },
    {
      id: '3',
      title: 'Electric Vehicle Market Shows Continued Growth',
      summary: 'Tesla and other EV manufacturers benefit from increasing consumer adoption and government incentives.',
      source: 'Bloomberg',
      timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
      category: 'markets',
      relatedStocks: ['TSLA']
    },
    {
      id: '4',
      title: 'Amazon Expands Cloud Services Division',
      summary: 'AWS continues to grow market share in enterprise cloud computing solutions.',
      source: 'Wall Street Journal',
      timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000), // 8 hours ago
      category: 'tech',
      relatedStocks: ['AMZN']
    }
  ];

  filteredNews: NewsItem[] = [];

  constructor(
    private navigationService: NavigationService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadNews();
  }

  loadNews(): void {
    // Simulate loading delay
    setTimeout(() => {
      this.filteredNews = this.mockNews;
      this.loading = false;
      this.filterNews();
    }, 1000);
  }

  selectCategory(category: string): void {
    this.selectedCategory = category;
    this.filterNews();
  }

  filterNews(): void {
    if (this.selectedCategory === 'all') {
      this.filteredNews = this.mockNews;
    } else {
      this.filteredNews = this.mockNews.filter(news => 
        news.category === this.selectedCategory
      );
    }
  }

  openArticle(article: NewsItem): void {
    // In a real app, this would open the full article
    alert(`Opening article: ${article.title}\n\nThis would navigate to the full article in a real implementation.`);
  }

  getTimeAgo(timestamp: Date): string {
    const now = new Date();
    const diffMs = now.getTime() - timestamp.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    
    if (diffHours < 1) {
      const diffMins = Math.floor(diffMs / (1000 * 60));
      return `${diffMins}m ago`;
    } else if (diffHours < 24) {
      return `${diffHours}h ago`;
    } else {
      const diffDays = Math.floor(diffHours / 24);
      return `${diffDays}d ago`;
    }
  }

  goHome(): void {
    this.router.navigate(['/']);
  }

  toggleMenu(): void {
    this.navigationService.toggleMenu();
  }
}

