import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';

import { Fundamentals } from '../../core/models/fundamentals.model';
import { StockQuote } from '../../core/models/stock-quote.model';
import { TechnicalSnapshot } from '../../core/models/technical-snapshot.model';
import { MarketDataService } from '../../core/services/market-data-service';
import { NewsItem } from '../../core/models/news-item.model';

@Component({
  selector: 'app-stock-detail',
  imports: [CommonModule],
  templateUrl: './stock-detail.html',
  styleUrl: './stock-detail.css',
})

export class StockDetail implements OnInit {
  public symbol: string = '';
  public quote?: StockQuote;
  public fundamentals?: Fundamentals;
  public technicals?: TechnicalSnapshot;
  public notFound: boolean = false;
  public relatedNews: NewsItem[] = [];

  constructor(
    private readonly route: ActivatedRoute,
    private readonly marketDataService: MarketDataService
  ){}

  public ngOnInit(): void {
    // this.symbol = (this.route.snapshot.paramMap.get('symbol') ?? '').toUpperCase();

    // changed to this so it listens to param changes
    this.route.paramMap.subscribe((params) => {
      const symbol = (params.get('symbol') ?? '').toUpperCase();
      this.loadStock(symbol);
    })
  }
  
  private loadStock(symbol: string): void {
    this.symbol = symbol;
    this.notFound = false;

    // fetch from BE
    this.marketDataService.getStockData(this.symbol).subscribe({
      next: (data) => {
        if (data) {
          this.quote = data.quote;

          // integrate chart here later on
          console.log("History loaded:", data.history.length, "points");
        } else {
          this.notFound = true;
        }
      },
      error: (err) => {
        console.error('Error load stock data', err);
        this.notFound = true;
      }
    })

    // 2. Temporarily keep these mocks until we build BE support for them
    // this.quote = this.marketDataService.getQuoteBySymbol(this.symbol);
    // this.fundamentals = this.marketDataService.getFundamentalSymbol(this.symbol);
    // this.technicals = this.marketDataService.getTechnicalSymbol(this.symbol);
    // this.relatedNews = this.marketDataService.getNewsBySymbol(this.symbol);
    
    this.fundamentals = undefined; 
    this.technicals = undefined;
    this.relatedNews = [];
  }
}
