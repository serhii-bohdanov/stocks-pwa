import { Component, OnInit, OnDestroy, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { Chart, registerables } from 'chart.js';
import { StockService } from '../../services/stock.service';
import { Stock, ChartDataPoint } from '../../models/stock.model';

Chart.register(...registerables);

@Component({
  selector: 'app-stock-detail',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container" *ngIf="stock">
      <!-- Header -->
      <header class="header">
        <button class="back-button" (click)="goBack()">← Back</button>
        <button class="menu-button">
          <div class="menu-icon">
            <div class="menu-line"></div>
            <div class="menu-line"></div>
            <div class="menu-line"></div>
          </div>
        </button>
      </header>

      <!-- Stock Details -->
      <div class="chart-container">
        <div class="stock-header">
          <h1 class="stock-title">{{ stock.name }}</h1>
          <div class="stock-subtitle">{{ stock.ticker }}</div>
          <div class="current-price">\${{ stock.price | number:'1.2-2' }}</div>
          <div 
            class="price-change"
            [class.negative]="stock.change < 0"
            [class.positive]="stock.change > 0"
          >
            {{ stock.change >= 0 ? '+' : '' }}{{ stock.change | number:'1.2-2' }} 
            ({{ stock.changePercent | number:'1.2-2' }}%)
          </div>
          
          <!-- Additional Stock Info -->
          <div class="stock-details" *ngIf="stock.high || stock.low || stock.open">
            <div class="detail-row" *ngIf="stock.high">
              <span class="detail-label">Day High:</span>
              <span class="detail-value">\${{ stock.high | number:'1.2-2' }}</span>
            </div>
            <div class="detail-row" *ngIf="stock.low">
              <span class="detail-label">Day Low:</span>
              <span class="detail-value">\${{ stock.low | number:'1.2-2' }}</span>
            </div>
            <div class="detail-row" *ngIf="stock.open">
              <span class="detail-label">Open:</span>
              <span class="detail-value">\${{ stock.open | number:'1.2-2' }}</span>
            </div>
            <div class="detail-row" *ngIf="stock.previousClose">
              <span class="detail-label">Prev Close:</span>
              <span class="detail-value">\${{ stock.previousClose | number:'1.2-2' }}</span>
            </div>
          </div>
          
          <div class="last-updated" *ngIf="stock.lastUpdated">
            Last updated: {{ stock.lastUpdated | date:'medium' }}
          </div>
        </div>

        <!-- Chart -->
        <div class="chart-wrapper">
          <canvas 
            #chartCanvas 
            width="400" 
            height="200"
          ></canvas>
        </div>
      </div>
    </div>

    <div class="container" *ngIf="!stock && !loading">
      <header class="header">
        <button class="back-button" (click)="goBack()">← Back</button>
      </header>
      <div class="chart-container">
        <h2>Stock not found</h2>
      </div>
    </div>
  `
})
export class StockDetailComponent implements OnInit, OnDestroy {
  @ViewChild('chartCanvas', { static: false }) chartCanvas!: ElementRef<HTMLCanvasElement>;
  
  stock: Stock | null = null;
  loading = true;
  chart: Chart | null = null;
  private destroy$ = new Subject<void>();

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private stockService: StockService
  ) {}

  ngOnInit(): void {
    const stockId = this.route.snapshot.paramMap.get('id');
    if (stockId) {
      this.loadStock(stockId);
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
    
    if (this.chart) {
      this.chart.destroy();
    }
  }

  loadStock(stockId: string): void {
    this.stockService.getStock(stockId)
      .pipe(takeUntil(this.destroy$))
      .subscribe(stock => {
        if (stock) {
          this.stock = stock;
          this.loadChartData(stockId);
        }
        this.loading = false;
      });
  }

  loadChartData(stockId: string): void {
    this.stockService.getChartData(stockId)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (chartData) => {
          console.log('Chart data received:', chartData);
          if (chartData && chartData.length > 0) {
            // Small delay to ensure canvas is rendered
            setTimeout(() => {
              this.createChart(chartData);
            }, 100);
          } else {
            console.warn('No chart data available for', stockId);
          }
        },
        error: (error) => {
          console.error('Error loading chart data:', error);
        }
      });
  }

  createChart(chartData: ChartDataPoint[]): void {
    if (!this.chartCanvas) {
      console.error('Chart canvas not available');
      return;
    }
    
    const canvas = this.chartCanvas.nativeElement;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      console.error('Cannot get 2D context from canvas');
      return;
    }

    if (!chartData || chartData.length === 0) {
      console.warn('No chart data to display');
      return;
    }

    console.log('Creating chart with', chartData.length, 'data points');

    // Destroy existing chart if it exists
    if (this.chart) {
      this.chart.destroy();
    }

    // Determine trend color based on first and last prices
    const firstPrice = chartData[0]?.price || 0;
    const lastPrice = chartData[chartData.length - 1]?.price || 0;
    const isPositiveTrend = lastPrice >= firstPrice;
    const trendColor = isPositiveTrend ? '#00c851' : '#ff3547';

    this.chart = new Chart(ctx, {
      type: 'line',
      data: {
        labels: chartData.map(point => {
          const date = new Date(point.date);
          return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        }),
        datasets: [{
          label: 'Close Price',
          data: chartData.map(point => point.price),
          borderColor: trendColor,
          backgroundColor: `${trendColor}15`,
          borderWidth: 2,
          fill: true,
          tension: 0.4,
          pointRadius: 1,
          pointHoverRadius: 8,
          pointBackgroundColor: trendColor,
          pointBorderColor: '#ffffff',
          pointBorderWidth: 2,
          pointHoverBackgroundColor: trendColor,
          pointHoverBorderColor: '#ffffff',
          pointHoverBorderWidth: 3
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          x: {
            display: true,
            grid: {
              display: false
            },
            ticks: {
              maxTicksLimit: 6
            }
          },
          y: {
            display: true,
            position: 'right',
            grid: {
              color: 'rgba(0, 0, 0, 0.05)'
            },
            ticks: {
              callback: function(value) {
                return '$' + Number(value).toFixed(2);
              }
            }
          }
        },
        plugins: {
          legend: {
            display: false
          },
          tooltip: {
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            titleColor: '#ffffff',
            bodyColor: '#ffffff',
            borderColor: '#00c851',
            borderWidth: 1,
            displayColors: false,
            callbacks: {
              title: function(context) {
                return context[0].label;
              },
              label: function(context: any) {
                const dataPoint = chartData[context.dataIndex];
                let label = `Close: $${Number(context.parsed.y).toFixed(2)}`;
                if (dataPoint.high && dataPoint.low) {
                  label += `\nHigh: $${dataPoint.high.toFixed(2)}`;
                  label += `\nLow: $${dataPoint.low.toFixed(2)}`;
                }
                if (dataPoint.volume) {
                  label += `\nVolume: ${(dataPoint.volume / 1000000).toFixed(1)}M`;
                }
                return label.split('\n');
              }
            }
          }
        },
        interaction: {
          intersect: false,
          mode: 'index'
        }
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/']);
  }
}
