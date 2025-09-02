import { Injectable } from '@angular/core';
import { Observable, of, forkJoin, BehaviorSubject, throwError } from 'rxjs';
import { map, catchError, tap, shareReplay } from 'rxjs/operators';
import { Stock, ChartDataPoint, StockCompany } from '../models/stock.model';
import { FinnhubApiService } from './finnhub-api.service';

@Injectable({
  providedIn: 'root'
})
export class StockService {
  private readonly companies: StockCompany[] = [
    { id: '1', name: 'Google', ticker: 'GOOGL' },
    { id: '2', name: 'Apple', ticker: 'AAPL' },
    { id: '3', name: 'Amazon', ticker: 'AMZN' },
    { id: '4', name: 'NVIDIA', ticker: 'NVDA' },
    { id: '5', name: 'Microsoft', ticker: 'MSFT' },
    { id: '6', name: 'Tesla', ticker: 'TSLA' },
    { id: '7', name: 'Meta', ticker: 'META' },
    { id: '8', name: 'Netflix', ticker: 'NFLX' },
    { id: '9', name: 'Adobe', ticker: 'ADBE' },
    { id: '10', name: 'Salesforce', ticker: 'CRM' },
    { id: '11', name: 'Intel', ticker: 'INTC' },
    { id: '12', name: 'AMD', ticker: 'AMD' },
    { id: '13', name: 'Oracle', ticker: 'ORCL' },
    { id: '14', name: 'IBM', ticker: 'IBM' },
    { id: '15', name: 'Cisco', ticker: 'CSCO' },
    { id: '16', name: 'PayPal', ticker: 'PYPL' },
    { id: '17', name: 'Zoom', ticker: 'ZM' },
    { id: '18', name: 'Spotify', ticker: 'SPOT' },
    { id: '19', name: 'Uber', ticker: 'UBER' },
    { id: '20', name: 'Airbnb', ticker: 'ABNB' }
  ];

  private stocksCache$ = new BehaviorSubject<Stock[]>([]);
  private lastFetchTime = 0;
  private readonly CACHE_DURATION = 60000; // 1 minute cache

  constructor(private finnhubApi: FinnhubApiService) {}

  /**
   * Get all stocks with real-time data
   */
  getStocks(forceRefresh: boolean = false): Observable<Stock[]> {
    const now = Date.now();
    const shouldFetch = forceRefresh || (now - this.lastFetchTime) > this.CACHE_DURATION;

    if (!shouldFetch && this.stocksCache$.value.length > 0) {
      return this.stocksCache$.asObservable();
    }

    // Create observable for each stock quote
    const stockQuotes$ = this.companies.map(company => 
      this.finnhubApi.getQuote(company.ticker).pipe(
        tap(quote => {
          console.log(`API Response for ${company.ticker}:`, quote);
        }),
        map(quote => ({
          id: company.id,
          name: company.name,
          ticker: company.ticker,
          price: quote.c || 0,
          change: quote.d || 0,
          changePercent: quote.dp || 0,
          high: quote.h || 0,
          low: quote.l || 0,
          open: quote.o || 0,
          previousClose: quote.pc || 0,
          lastUpdated: new Date(),
          isLoading: false
        } as Stock)),
        catchError(error => {
          console.error(`Error fetching ${company.ticker}:`, error);
          return of({
            id: company.id,
            name: company.name,
            ticker: company.ticker,
            price: 0,
            change: 0,
            changePercent: 0,
            isLoading: false,
            lastUpdated: new Date()
          } as Stock);
        })
      )
    );

    return forkJoin(stockQuotes$).pipe(
      tap(stocks => {
        this.lastFetchTime = now;
        this.stocksCache$.next(stocks);
      }),
      shareReplay(1),
      catchError(error => {
        console.error('Error fetching stocks:', error);
        return throwError(() => error);
      })
    );
  }

  /**
   * Get single stock by ID
   */
  getStock(id: string): Observable<Stock | undefined> {
    const company = this.companies.find(c => c.id === id);
    if (!company) {
      return of(undefined);
    }

    return this.finnhubApi.getQuote(company.ticker).pipe(
      map(quote => ({
        id: company.id,
        name: company.name,
        ticker: company.ticker,
        price: quote.c || 0,
        change: quote.d || 0,
        changePercent: quote.dp || 0,
        high: quote.h,
        low: quote.l,
        open: quote.o,
        previousClose: quote.pc,
        lastUpdated: new Date(),
        isLoading: false
      } as Stock)),
      catchError(error => {
        console.error(`Error fetching stock ${company.ticker}:`, error);
        return of({
          id: company.id,
          name: company.name,
          ticker: company.ticker,
          price: 0,
          change: 0,
          changePercent: 0,
          isLoading: false,
          lastUpdated: new Date()
        } as Stock);
      })
    );
  }

  /**
   * Get historical chart data for a stock
   */
  getChartData(stockId: string, days: number = 30): Observable<ChartDataPoint[]> {
    const company = this.companies.find(c => c.id === stockId);
    if (!company) {
      return of([]);
    }

    const toDate = Math.floor(Date.now() / 1000);
    const fromDate = Math.floor((Date.now() - days * 24 * 60 * 60 * 1000) / 1000);

    return this.finnhubApi.getCandles(company.ticker, 'D', fromDate, toDate).pipe(
      tap(candles => {
        console.log(`Raw candles data for ${company.ticker}:`, candles);
      }),
      map(candles => {
        if (candles.s !== 'ok' || !candles.c || candles.c.length === 0) {
          console.warn(`No candle data available for ${company.ticker}. Status: ${candles.s}. Generating fallback data.`);
          return this.generateFallbackChartData(company.ticker, days);
        }

        const chartData = candles.c.map((price, index) => ({
          date: new Date(candles.t[index] * 1000).toISOString().split('T')[0],
          price: price,
          high: candles.h[index],
          low: candles.l[index],
          open: candles.o[index],
          volume: candles.v[index],
          timestamp: candles.t[index]
        } as ChartDataPoint));

        console.log(`Processed chart data for ${company.ticker}:`, chartData.length, 'points');
        return chartData;
      }),
      catchError(error => {
        console.error(`Error fetching chart data for ${company.ticker}:`, error);
        console.log('Generating fallback chart data due to error');
        return of(this.generateFallbackChartData(company.ticker, days));
      })
    );
  }

  /**
   * Generate fallback chart data when API data is not available
   */
  private generateFallbackChartData(ticker: string, days: number): ChartDataPoint[] {
    // Get current stock data if available
    const currentStock = this.stocksCache$.value.find(s => s.ticker === ticker);
    const basePrice = currentStock?.price || 150; // Use current price or fallback
    
    const chartData: ChartDataPoint[] = [];
    const today = new Date();
    
    for (let i = days - 1; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      
      // Generate realistic price variations around the base price
      const variation = (Math.random() - 0.5) * 0.08; // ±4% variation
      const trendFactor = (days - i) / days * 0.02; // Slight upward trend
      const price = basePrice * (1 + variation + trendFactor);
      
      chartData.push({
        date: date.toISOString().split('T')[0],
        price: Math.round(price * 100) / 100,
        high: Math.round(price * 1.02 * 100) / 100,
        low: Math.round(price * 0.98 * 100) / 100,
        open: Math.round(price * 0.999 * 100) / 100,
        volume: Math.floor(Math.random() * 1000000) + 500000,
        timestamp: Math.floor(date.getTime() / 1000)
      });
    }
    
    console.log(`Generated fallback chart data for ${ticker}:`, chartData.length, 'points');
    return chartData;
  }

  /**
   * Get company profile information
   */
  getCompanyProfile(stockId: string): Observable<any> {
    const company = this.companies.find(c => c.id === stockId);
    if (!company) {
      return of(null);
    }

    return this.finnhubApi.getCompanyProfile(company.ticker).pipe(
      catchError(error => {
        console.error(`Error fetching company profile for ${company.ticker}:`, error);
        return of(null);
      })
    );
  }

  /**
   * Force refresh all stock data
   */
  refreshStocks(): Observable<Stock[]> {
    return this.getStocks(true);
  }

  /**
   * Get cached stocks without API call
   */
  getCachedStocks(): Stock[] {
    return this.stocksCache$.value;
  }

  /**
   * Clear cache
   */
  clearCache(): void {
    this.stocksCache$.next([]);
    this.lastFetchTime = 0;
  }
}
