import axios from "axios";
import { YahooChartResponse, ChartPoint, StockDataResponse, StockQuote } from "../models/stock.model";

export class YahooFinanceService {
  private readonly baseUrl = 'https://query1.finance.yahoo.com/v8/finance/chart';

  /**
   * Fetches stock data from Yahoo Finance API.
   * @param symbol Stock ticker (e.g., INET.JK)
   * @param range The time period (e.g., 1mo, 1y)
   * @param interval The bar size (e.g., 1d, 1wk)
  */

  async getStockData(symbol: string, range: string = '1mo', interval: string = '1d'): Promise<StockDataResponse> {
    try {
      const response = await axios.get<YahooChartResponse>(`${this.baseUrl}/${symbol}.JK`, {
        params: {
          range,
          interval,
          indicators: 'quote',
          includeTimestamps: 'true'
        },
      });

      // Defensive check 1: Ensure valid result exists
      const result = response.data?.chart?.result?.[0];
      if (!result) {
        throw new Error(`Stock symbol "${symbol}" not found.`);
      }

      // return response.data;
      return this.mapYahooResponse(result);
      
    } catch (error: any) {
      console.error('Error fetching data from Yahoo Finance:', error.message);
      throw new Error('Failed to fetch stock data')
    }
  }

  private mapYahooResponse(result: any): StockDataResponse {
    const { meta, timestamp = [], indicators} = result;
    const quoteData = indicators?.quote?.[0] || {};

    // Defensive check 2: Handle missing or null prices
    const price = meta.regularMarketPrice ?? 0;
    const prevClose = meta.chartPreviousClose ?? price;
    const change = price - prevClose;
    const changePercent = prevClose !== 0 ? (change / prevClose) * 100 : 0;

    const mappedQuote: StockQuote = {
      symbol: meta.symbol || 'N/A',
      name: meta.longName || meta.shortName || meta.symbol || 'Unknown Company',
      currency: meta.currency || 'USD',
      exchange: meta.exchangeName || 'Unknown',
      price: price,
      change: Number(change.toFixed(2)),
      changePercent: Number(changePercent.toFixed(2)),
      // Safe access to the last 'open' price point
      open: quoteData.open?.[quoteData.open.length - 1] ?? price,
      high: meta.regularMarketDayHigh ?? price,
      low: meta.regularMarketDayLow ?? price,
      previousClose: prevClose,
      volume: meta.regularMarketVolume ?? 0,
      updatedAt: meta.regularMarketTime ?? Math.floor(Date.now() / 1000),
    }

    // Defensive check 3: Map historical points and filter out invalid/null data
    const history: ChartPoint[] = timestamp.map((time: number, index: number) => ({   
      timestamp: time,
      open: quoteData.open?.[index] ?? 0,
      high: quoteData.high?.[index] ?? 0,
      low: quoteData.low?.[index] ?? 0,
      close: quoteData.close?.[index] ?? 0,
      volume: quoteData.volume?.[index] ?? 0,
    })).filter((point: any) => point.close !== 0 && point.close !== null);

    return {
      quote: mappedQuote,
      history
    }
  }
}