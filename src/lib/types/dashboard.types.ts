// -------------------------------------------------------------
// Types
// -------------------------------------------------------------
export interface Holding {
  symbol: string;
  buyPrice: number;
  qty: number;
}

export interface BestPerformer {
  symbol: string;
  changePercent: number;
}

export interface PortfolioSummary {
  invested: number;
  totalValue: number;
  profitLoss: number;
  bestPerformer: BestPerformer | null;
}

export interface ChartPoint {
  day: string;
  value: number;
}
