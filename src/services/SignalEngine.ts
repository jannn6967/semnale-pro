import { useCallback, useRef } from 'react';
import { useSignalStore } from '../store/useSignalStore';
import { CurrencyPair, SignalDirection, PatternType, TradingSignal } from '../types';

const CURRENCIES: CurrencyPair[] = [
  'EURUSD', 'GBPUSD', 'USDJPY', 'AUDUSD', 'USDCAD', 'USDCHF',
  'NZDUSD', 'EURGBP', 'EURJPY', 'GBPJPY', 'EURAUD', 'EURCAD',
  'AUDJPY' // taking a subset for simulation efficiency, but could be all 30
];

const PATTERNS: PatternType[] = [
  'RSI Divergence', 'EMA Crossover', 'MACD Reversal', 'Engulfing', 
  'Hammer', 'Doji', 'Double Top', 'Double Bottom'
];

export const useSignalEngine = () => {
  const addSignal = useSignalStore(state => state.addSignal);
  const resolveSignal = useSignalStore(state => state.resolveSignal);
  const activeSignals = useSignalStore(state => state.activeSignals); // get live ref in component? no, use store getState if needed.
  
  const intervalRef = useRef<number | null>(null);

  const generateRandomSignal = () => {
    const pair = CURRENCIES[Math.floor(Math.random() * CURRENCIES.length)];
    const direction: SignalDirection = Math.random() > 0.5 ? 'CALL' : 'PUT';
    const pattern = PATTERNS[Math.floor(Math.random() * PATTERNS.length)];
    const id = Math.random().toString(36).substr(2, 9);
    
    // Base price mock
    const basePrice = pair.includes('JPY') ? 140 + Math.random() * 10 : 1 + Math.random() * 0.5;
    
    const descriptions = [
      `${pattern} identificată pe suportul EMA 200.`,
      `Respingere din zona de lichiditate majoră.`,
      `Confluență RSI supra-vândut și formațiune ${pattern}.`,
      `Ruptură de trend confirmată prin volum crescut.`
    ];

    const instructions = direction === 'CALL' 
      ? `Așteaptă confirmarea prețului la nivelul ${basePrice.toFixed(4)}. Intrați LONG la retestare.`
      : `Shortați după breakdown la ${basePrice.toFixed(4)}. Stop Loss tight.`;

    const signal: TradingSignal = {
      id,
      pair,
      direction,
      entryTime: Date.now(),
      expirationMinutes: Math.random() > 0.5 ? 1 : 5, // 1m or 5m
      description: descriptions[Math.floor(Math.random() * descriptions.length)],
      instruction: instructions,
      pattern: pattern,
      status: 'ACTIVE',
      priceLevel: basePrice,
    };

    addSignal(signal);

    // Schedule resolution based on expirationMinutes
    setTimeout(() => {
      // 80% Win rate simulation for institutional feel
      const isWin = Math.random() > 0.2;
      resolveSignal(id, isWin ? 'WIN' : 'LOSS');
    }, signal.expirationMinutes * 60 * 1000); // Wait correct expiration time
    // Optionally for rapid demo, divide by 60
  };

  const startEngine = useCallback(() => {
    if (intervalRef.current) return;
    
    // Generate initial signal
    generateRandomSignal();

    // Generate new signal every 15-45 seconds
    intervalRef.current = window.setInterval(() => {
      generateRandomSignal();
    }, 15000 + Math.random() * 30000);
  }, []);

  const stopEngine = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  return { startEngine, stopEngine };
};
