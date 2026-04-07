import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';

import { IndexData } from '../../core/models/index-data.model';
import { StockQuote } from '../../core/models/stock-quote.model';
import { MarketDataService } from '../../core/services/market-data-service';

@Component({
  selector: 'app-indices',
  imports: [RouterLink],
  templateUrl: './indices.html',
  styleUrl: './indices.css',
})

export class Indices implements OnInit {
  public indices: IndexData[] = [];
  public selectedIndexId: string = '';
  public selectedIndex?: IndexData;
  public members: StockQuote[] = [];

  constructor(private readonly marketDataService: MarketDataService) {}

  ngOnInit(): void {
    this.indices = this.marketDataService.getIndices();

    if (this.indices.length > 0) {
      this.selectIndex(this.indices[0].indexId);
    }
  }

  public selectIndex(indexId: string): void {
    this.selectedIndexId = indexId;
    this.selectedIndex = this.marketDataService.getIndexById(indexId);

    if (!this.selectedIndex) {
      this.members = [];
      return;
    }
    
    // this.members = this.marketDataService.getQuotesBySymbols(this.selectedIndex.constituents);
  }

}
