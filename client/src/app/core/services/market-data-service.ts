import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
// import { MARKET_API_CONFIG } from '../config/market-api.config';

import { Fundamentals } from '../models/fundamentals.model';
import { IndexData } from '../models/index-data.model';
import { NewsItem } from '../models/news-item.model';
import { StockQuote, StockDataResponse } from '../models/stock-quote.model';
import { TechnicalSnapshot } from '../models/technical-snapshot.model';
import { MOCK_FUNDAMENTALS, MOCK_INDICES, MOCK_NEWS, MOCK_QUOTES, MOCK_TECHNICALS } from '../mock/mock-data';

@Injectable({
  providedIn: 'root',
})

export class MarketDataService {
  private readonly apiUrl = 'http://localhost:3000/api/stocks';

  constructor(private readonly http: HttpClient) {}
  
  /**                                                                               
  * Fetches real-time and historical stock data from backend.                  
  * @param symbol Stock ticker (e.g., ADMR.JK)                                     
  * @param range Time period (1d, 5d, 1mo, 1y, etc.)                               
  * @param interval Bar size (1m, 5m, 1h, 1d, etc.)                                
  */ 

  public getStockData(symbol: string, range: string = '1mo', interval: string = '1d'): 
  Observable<StockDataResponse | null>{
    const params = new HttpParams()
      .set('range', range)
      .set('interval', interval);

    return this.http.get<any>(`${this.apiUrl}/${symbol}`, {params}).pipe(
      // The backend sends { success: true, data: { quote, history } }
      map(response => response.success ? response.data : null),
      catchError(error => {
        console.error('Error fetching stock data', error);
        return of(null);
      })
    );
  }

  // ----------------
  public getQuotes(): StockQuote[] {
    return MOCK_QUOTES;  
  }

  // public getQuoteBySymbol(symbol: string): StockQuote | undefined {
  //   return MOCK_QUOTES.find((item) => item.symbol === symbol.toUpperCase());
  // } 

  // public getFundamentalSymbol(symbol: string): Fundamentals | undefined {
  //   return MOCK_FUNDAMENTALS.find((item) => item.symbol === symbol.toUpperCase());
  // } 

  // public getTechnicalSymbol(symbol: string): TechnicalSnapshot | undefined {
  //   return MOCK_TECHNICALS.find((item) => item.symbol === symbol.toUpperCase());
  // }

  public getNews(): NewsItem[] {
    return MOCK_NEWS;
  }

  // public getNewsBySymbol(symbol: string): NewsItem[] {
  //   const normalized = symbol.toUpperCase();
  //   return MOCK_NEWS.filter((item) => item.relatedSymbols.includes(normalized));
  // }

  public getIndices(): IndexData[] {
    return MOCK_INDICES;
  }

  public getIndexById(indexId: string): IndexData | undefined {
    return MOCK_INDICES.find(
      (item) => item.indexId.toUpperCase() === indexId.toUpperCase()
    );
  }

  // public getQuotesBySymbols(symbols: string[]): StockQuote[] {
  //   const set = new Set(symbols.map((s) => s.toUpperCase()));
  //   return MOCK_QUOTES.filter((q) => set.has(q.symbol));
  // }

  // --- 
  // private toApiSymbol(symbol: string): string {
  //   const upper = symbol.toUpperCase();
  //   return upper.includes('.') ? upper : `${upper}${MARKET_API_CONFIG.symbolSuffix}`;
  // }

}

   