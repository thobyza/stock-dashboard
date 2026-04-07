import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { StockQuote } from '../../core/models/stock-quote.model';
import { MarketDataService } from '../../core/services/market-data-service';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink, CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})

export class Dashboard {
  public quotes: StockQuote[] = [];

  constructor(private readonly marketDataService: MarketDataService) {
    this.quotes = this.marketDataService.getQuotes();
  }

}
