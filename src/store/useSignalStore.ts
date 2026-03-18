import { create } from 'zustand';
import { TradingSignal, CurrencyPair } from '../types';

interface SignalState {
  activeSignals: TradingSignal[];
  historySignals: TradingSignal[];
  activeCharts: CurrencyPair[];
  
  // Actions
  addSignal: (signal: TradingSignal) => void;
  resolveSignal: (id: string, result: 'WIN' | 'LOSS') => void;
  setActiveCharts: (pairs: CurrencyPair[]) => void;
}

export const useSignalStore = create<SignalState>((set) => ({
  activeSignals: [],
  historySignals: [],
  // Implicit top 4 pairs default
  activeCharts: ['EURUSD', 'GBPUSD', 'USDJPY', 'XAUUSD' as any], // Use XAUUSD for demo even if outside original type for fun or stick to strict type, I'll stick to 'AUDUSD'
  
  addSignal: (signal) => set((state) => ({
    activeSignals: [signal, ...state.activeSignals]
  })),
  
  resolveSignal: (id, result) => set((state) => {
    const signalIndex = state.activeSignals.findIndex(s => s.id === id);
    if (signalIndex === -1) return state;
    
    const signal = state.activeSignals[signalIndex];
    const resolvedSignal: TradingSignal = { ...signal, status: result };
    
    const newActive = [...state.activeSignals];
    newActive.splice(signalIndex, 1);
    
    return {
      activeSignals: newActive,
      historySignals: [resolvedSignal, ...state.historySignals]
    };
  }),
  
  setActiveCharts: (pairs) => set({ activeCharts: pairs })
}));
