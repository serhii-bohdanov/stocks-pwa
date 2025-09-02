import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ApiTestService {
  constructor(private http: HttpClient) {}

  testApiConnection(): Observable<any> {
    return this.http.get(`${environment.finnhubApiUrl}/quote`, {
      params: {
        symbol: 'AAPL',
        token: environment.finnhubApiKey
      }
    });
  }

  testApiWithDifferentFormat(): Observable<any> {
    const url = `${environment.finnhubApiUrl}/quote?symbol=AAPL&token=${environment.finnhubApiKey}`;
    console.log('Testing API with URL:', url);
    
    return this.http.get(url);
  }
}
