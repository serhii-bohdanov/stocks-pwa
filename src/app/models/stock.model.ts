export interface Stock {
  id: string;
  name: string;
  ticker: string;
  price: number;
  change: number;
  changePercent: number;
  high?: number;
  low?: number;
  open?: number;
  previousClose?: number;
  volume?: number;
  marketCap?: number;
  isLoading?: boolean;
  lastUpdated?: Date;
}

export interface ChartDataPoint {
  date: string;
  price: number;
  high?: number;
  low?: number;
  open?: number;
  volume?: number;
  timestamp?: number;
}

export interface StockCompany {
  id: string;
  name: string;
  ticker: string;
  exchange?: string;
  country?: string;
  industry?: string;
  website?: string;
  logo?: string;
}
