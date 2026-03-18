export type CurrencyPair =
  | 'EURUSD' | 'GBPUSD' | 'USDJPY' | 'AUDUSD' | 'USDCAD' | 'USDCHF'
  | 'NZDUSD' | 'EURGBP' | 'EURJPY' | 'GBPJPY' | 'EURAUD' | 'EURCAD'
  | 'AUDJPY' | 'CADJPY' | 'CHFJPY' | 'NZDJPY' | 'GBPAUD' | 'GBPCAD'
  | 'GBPCHF' | 'AUDCAD' | 'AUDCHF' | 'NZDCAD' | 'NZDCHF' | 'EURNZD'
  | 'GBPNZD' | 'CADCHF' | 'EURCHF' | 'USDMXN' | 'USDZAR' | 'USDTRY';

export type SignalDirection = 'CALL' | 'PUT';

export type SignalStatus = 'ACTIVE' | 'WIN' | 'LOSS';

export type PatternType = 'RSI Divergence' | 'EMA Crossover' | 'MACD Reversal' | 'Engulfing' | 'Hammer' | 'Doji' | 'Double Top' | 'Double Bottom';

export interface TradingSignal {
  id: string;
  pair: CurrencyPair;
  direction: SignalDirection;
  entryTime: number; // timestamp
  expirationMinutes: number; // 1 or 5
  description: string;
  instruction: string;
  pattern: PatternType;
  status: SignalStatus;
  priceLevel: number;
}
