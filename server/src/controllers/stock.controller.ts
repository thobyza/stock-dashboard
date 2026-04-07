import { Request, Response } from 'express';
import { YahooFinanceService } from '../services/yahoo-finance.service';

export class StockController {
  private yahooFinanceServices: YahooFinanceService;

  constructor(){
    this.yahooFinanceServices = new YahooFinanceService();
  }

  /*
  * GET /api/stocks/:symbol
  * Fetches stock data from the Yahoo Finance service.
  */

  getStock = async (req: Request, res: Response) => { 
    const { symbol } = req.params;
    // const { range, interval } = req.query;
    const range = (req.query.range as string) || '1mo';                                                                                                                                                     
    const interval = (req.query.interval as string) || '1d';  

    try {
      if (!symbol) {
        return res.status(400).json({ success: false, message: 'Symbol is required' });
      } 

      const data = await this.yahooFinanceServices.getStockData(
        symbol as string,
        range,
        interval
      );

      return res.status(200).json({
        success: true,
        data
      })

    } catch (error: any) {
      return res.status(500).json({
        success: false,
        message: error.message
      }); 
    }
  }

}