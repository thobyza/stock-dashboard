// export interface StockResponse {
//   chart: {
//     result: Array<{
//       meta: any,
//       timestamp: number[],
//       indicators: {
//         quote: Array<{
//           open: number[];
//           high: number[];
//           close: number[];
//           volume: number[];
//         }>
//       }
//     }>
//   }
// }

export interface StockQuote {                                                                                                                          
  symbol: string;                                                                                                                                      
  name: string;                                                                                                                                        
  currency: string;                                                                                                                                    
  exchange: string;                                                                                                                                    
  price: number;                                                                                                                                       
  change: number;                                                                                                                                      
  changePercent: number;                                                                                                                               
  open: number;                                                                                                                                        
  high: number;                                                                                                                                        
  low: number;                                                                                                                                         
  previousClose: number;                                                                                                                               
  volume: number;                                                                                                                                      
  marketCap?: number;                                                                                                                                  
  updatedAt: number; // Unix timestamp                                                                                                                 
}

export interface ChartPoint {                                                                                                                          
  timestamp: number;                                                                                                                                   
  open: number;                                                                                                                                        
  high: number;                                                                                                                                        
  low: number;                                                                                                                                         
  close: number;                                                                                                                                       
  volume: number;                                                                                                                                      
}                                                                                                                                                      
                                                                                                                                                       
export interface StockDataResponse {                                                                                                                   
  quote: StockQuote;                                                                                                                                   
  history: ChartPoint[];                                                                                                                               
}                                                                                                                                                      
                                                                                                                                                       
/**                                                                                                                                                    
 * Raw Yahoo Finance Chart Response Structure                                                                                                          
 * (Based on actual API output)                                                                                                                        
 */                                                                                                                                                    
export interface YahooChartResponse {                                                                                                                  
  chart: {                                                                                                                                             
    result: Array<{                                                                                                                                    
      meta: {                                                                                                                                          
        currency: string;                                                                                                                              
        symbol: string;                                                                                                                                
        exchangeName: string;                                                                                                                          
        fullExchangeName: string;                                                                                                                      
        instrumentType: string;                                                                                                                        
        firstTradeDate: number;                                                                                                                        
        regularMarketTime: number;                                                                                                                     
        gmtoffset: number;                                                                                                                             
        timezone: string;                                                                                                                              
        exchangeTimezoneName: string;                                                                                                                  
        regularMarketPrice: number;                                                                                                                    
        chartPreviousClose: number;                                                                                                                    
        priceHint: number;                                                                                                                             
        longName?: string;                                                                                                                             
        shortName?: string;                                                                                                                            
        regularMarketDayHigh: number;                                                                                                                  
        regularMarketDayLow: number;                                                                                                                   
        regularMarketVolume: number;                                                                                                                   
        [key: string]: any;                                                                                                                            
      };                                                                                                                                               
      timestamp: number[];                                                                                                                             
      indicators: {                                                                                                                                    
        quote: Array<{                                                                                                                                 
          low: (number | null)[];                                                                                                                      
          open: (number | null)[];                                                                                                                     
          volume: (number | null)[];                                                                                                                   
          high: (number | null)[];                                                                                                                     
          close: (number | null)[];                                                                                                                    
        }>;                                                                                                                                            
      };                                                                                                                                               
    }>;                                                                                                                                                
    error: any;                                                                                                                                        
  };                                                                                                                                                   
}      