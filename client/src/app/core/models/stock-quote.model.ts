export interface StockQuote {
    // symbol: string;
    // name: string;
    // price: number;
    // change: number;
    // changePct: number;
    // volume: number;
    // updatedAt: string;

    // Update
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