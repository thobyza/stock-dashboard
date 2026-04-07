import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { NewsItem } from '../../core/models/news-item.model';
import { MarketDataService } from '../../core/services/market-data-service';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-news',
  imports: [RouterLink, CommonModule],
  templateUrl: './news.html',
  styleUrl: './news.css',
})

export class News implements OnInit{
  public newsItem: NewsItem[] = [];


  constructor(private readonly marketDataService: MarketDataService) {}

  ngOnInit(): void {
    this.newsItem = this.marketDataService.getNews();
  }
}
