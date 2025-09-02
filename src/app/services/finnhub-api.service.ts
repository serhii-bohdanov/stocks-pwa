import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { environment } from '../../environments/environment';

export interface FinnhubQuote {
  c: number; // Current price
  d: number; // Change
  dp: number; // Percent change
  h: number; // High price of the day
  l: number; // Low price of the day
  o: number; // Open price of the day
  pc: number; // Previous close price
  t: number; // Timestamp
}

export interface FinnhubCandle {
  c: number[]; // Close prices
  h: number[]; // High prices
  l: number[]; // Low prices
  o: number[]; // Open prices
  s: string; // Status
  t: number[]; // Timestamps
  v: number[]; // Volume
}

export interface FinnhubCompanyProfile {
  country: string;
  currency: string;
  exchange: string;
  ipo: string;
  marketCapitalization: number;
  name: string;
  phone: string;
  shareOutstanding: number;
  ticker: string;
  weburl: string;
  logo: string;
  finnhubIndustry: string;
}

@Injectable({
  providedIn: 'root'
})
export class FinnhubApiService {
  private readonly apiUrl = environment.finnhubApiUrl;
  private readonly apiKey = environment.finnhubApiKey;

  constructor(private http: HttpClient) {}

  /**
   * Get real-time quote for a stock
   */
  getQuote(symbol: string): Observable<FinnhubQuote> {
    return this.http.get<FinnhubQuote>(`${this.apiUrl}/quote`, {
      params: { 
        symbol: symbol,
        token: this.apiKey 
      }
    }).pipe(
      catchError(this.handleError)
    );
  }

  /**
   * Get historical candle data for charts
   */
  getCandles(symbol: string, resolution: string = 'D', from?: number, to?: number): Observable<FinnhubCandle> {
    // Default to last 30 days if not specified
    const toDate = to || Math.floor(Date.now() / 1000);
    const fromDate = from || Math.floor((Date.now() - 30 * 24 * 60 * 60 * 1000) / 1000);

    return this.http.get<FinnhubCandle>(`${this.apiUrl}/stock/candle`, {
      params: {
        symbol: symbol,
        resolution: resolution,
        from: fromDate.toString(),
        to: toDate.toString(),
        token: this.apiKey
      }
    }).pipe(
      catchError(this.handleError)
    );
  }

  /**
   * Get company profile information
   */
  getCompanyProfile(symbol: string): Observable<FinnhubCompanyProfile> {
    return this.http.get<FinnhubCompanyProfile>(`${this.apiUrl}/stock/profile2`, {
      params: { 
        symbol: symbol,
        token: this.apiKey 
      }
    }).pipe(
      catchError(this.handleError)
    );
  }

  /**
   * Get market status
   */
  getMarketStatus(exchange: string = 'US'): Observable<any> {
    const params = new HttpParams()
      .set('exchange', exchange)
      .set('token', this.apiKey);

    return this.http.get(`${this.apiUrl}/stock/market-status`, { params })
      .pipe(
        catchError(this.handleError)
      );
  }

  private handleError(error: any): Observable<never> {
    console.error('Finnhub API Error:', error);
    
    if (error.status === 429) {
      return throwError(() => new Error('API rate limit exceeded. Please try again later.'));
    } else if (error.status === 401) {
      return throwError(() => new Error('Invalid API key. Please check your credentials.'));
    } else if (error.status === 0) {
      return throwError(() => new Error('Network error. Please check your internet connection.'));
    }
    
    return throwError(() => new Error('Failed to fetch stock data. Please try again.'));
  }
}
