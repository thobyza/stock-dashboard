import { Fundamentals } from '../models/fundamentals.model';
import { IndexData } from '../models/index-data.model';
import { NewsItem } from '../models/news-item.model';
import { StockQuote } from '../models/stock-quote.model';
import { TechnicalSnapshot } from '../models/technical-snapshot.model';

export const MOCK_QUOTES: StockQuote[] = [
    {
        symbol: 'BBCA',
        name: 'Bank Central Asia Tbk',
        currency: 'IDR',
        exchange: 'JKT',
        price: 10250,
        change: 75,
        changePercent: 0.74,
        open: 10175,
        high: 10300,
        low: 10150,
        previousClose: 10175,
        volume: 22450000,
        updatedAt: 1772416800, // Unix timestamp instead of string
    },
    {
        symbol: 'BBRI',
        name: 'Bank Rakyat Indonesia Tbk',
        currency: 'IDR',
        exchange: 'JKT',
        price: 5650,
        change: -20,
        changePercent: -0.35,
        open: 5675,
        high: 5700,
        low: 5625,
        previousClose: 5670,
        volume: 45120000,
        updatedAt: 1772416800,
    },
    {
       symbol: 'TLKM',
       name: 'Telkom Indonesia Tbk',
       currency: 'IDR',
       exchange: 'JKT',
       price: 3820,
       change: 15,
       changePercent: 0.39,
       open: 3800,
       high: 3850,
       low: 3790,
       previousClose: 3805,
       volume: 31800000,
       updatedAt: 1772416800,
    },
    {
       symbol: 'ASII',
       name: 'Astra International Tbk',
       currency: 'IDR',
       exchange: 'JKT',
       price: 4975,
       change: 25,
       changePercent: 0.51,
       open: 4950,
       high: 5000,
       low: 4925,
       previousClose: 4950,
       volume: 12750000,
       updatedAt: 1772416800,
    }
];

export const MOCK_FUNDAMENTALS: Fundamentals[] = [
    { symbol: 'BBCA', marketCap: 1265000000000000, pbv: 4.8, pe: 24.5, eps: 418, roe: 19.2, dividendYield: 1.7, updatedAt: '2026-03-02T09:00:00+07:00' },
    { symbol: 'BBRI', marketCap: 855000000000000, pbv: 2.2, pe: 13.9, eps: 406, roe: 16.3, dividendYield: 3.8, updatedAt: '2026-03-02T09:00:00+07:00' },
    { symbol: 'TLKM', marketCap: 378000000000000, pbv: 2.7, pe: 14.8, eps: 258, roe: 18.1, dividendYield: 4.5, updatedAt: '2026-03-02T09:00:00+07:00' },
    { symbol: 'ASII', marketCap: 201000000000000, pbv: 1.1, pe: 9.2, eps: 540, roe: 11.8, dividendYield: 5.1, updatedAt: '2026-03-02T09:00:00+07:00' }
];

export const MOCK_TECHNICALS: TechnicalSnapshot[] = [
    { symbol: 'BBCA', ma20: 10110, ma50: 9980, ma100: 9450, rsi14: 58.7, stochK: 63.2, stochD: 59.8, updatedAt: '2026-03-02T09:00:00+07:00' },
    { symbol: 'BBRI', ma20: 5710, ma50: 5600, ma100: 5355, rsi14: 47.1, stochK: 41.6, stochD: 45.4, updatedAt: '2026-03-02T09:00:00+07:00' },
    { symbol: 'TLKM', ma20: 3785, ma50: 3720, ma100: 3605, rsi14: 54.3, stochK: 57.4, stochD: 52.1, updatedAt: '2026-03-02T09:00:00+07:00' },
    { symbol: 'ASII', ma20: 4920, ma50: 4860, ma100: 4715, rsi14: 56.2, stochK: 61.5, stochD: 58.2, updatedAt: '2026-03-02T09:00:00+07:00' }
];

export const MOCK_INDICES: IndexData[] = [
    {
      indexId: 'LQ45',
      indexName: 'LQ45',
      constituents: ['BBCA', 'BBRI', 'ASII'],
      updatedAt: '2026-03-02T09:00:00+07:00'
    },
    {
      indexId: 'KOMPAS100',
      indexName: 'KOMPAS100',
      constituents: ['BBCA', 'BBRI', 'TLKM', 'ASII'],
      updatedAt: '2026-03-02T09:00:00+07:00'
    }];

export const MOCK_NEWS: NewsItem[] = [
    { id: 'n1', title: 'IHSG closes higher as banking stocks lead gains', source: 'IDX Daily', publishedAt: '2026-03-02T16:05:00+07:00', url: 'https://example.com/news/ihsg-banks', relatedSymbols: ['BBCA', 'BBRI'] },
    { id: 'n2', title: 'Telecom sector in focus ahead of quarterly results', source: 'Market Nusantara', publishedAt: '2026-03-02T12:10:00+07:00', url: 'https://example.com/news/telco-focus', relatedSymbols: ['TLKM'] },
    { id: 'n3', title: 'LQ45 rebalancing speculation increases trading activity', source: 'Bursa Watch', publishedAt: '2026-03-01T18:20:00+07:00', url: 'https://example.com/news/lq45-rebalance', relatedSymbols: ['ASII', 'BBCA', 'TLKM'] }
];