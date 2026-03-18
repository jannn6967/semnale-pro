import React, { useState } from 'react';
import { useSignalStore } from '../store/useSignalStore';
import { ArrowUpRight, ArrowDownRight, Clock, Activity, CheckCircle, XCircle } from 'lucide-react';
import { format } from 'date-fns';
import { TradingSignal } from '../types';

export const Sidebar: React.FC = () => {
  const [tab, setTab] = useState<'ACTIVE' | 'HISTORY'>('ACTIVE');
  const activeSignals = useSignalStore(state => state.activeSignals);
  const historySignals = useSignalStore(state => state.historySignals);

  const displaySignals = tab === 'ACTIVE' ? activeSignals : historySignals;

  return (
    <aside className="w-80 h-screen bg-gray-900 border-r border-gray-800 flex flex-col text-sm">
      <div className="p-5 border-b border-gray-800">
        <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
          <Activity className="text-[#00ff88]" size={24} />
          PRO Signals
        </h1>
        <p className="text-gray-400 mt-1 text-xs uppercase tracking-widest font-semibold">Institutional Grade</p>
      </div>

      <div className="flex border-b border-gray-800">
        <button 
          onClick={() => setTab('ACTIVE')}
          className={`flex-1 py-3 text-center transition-colors font-medium border-b-2 ${tab === 'ACTIVE' ? 'border-[#00ff88] text-white' : 'border-transparent text-gray-400 hover:text-gray-200'}`}
        >
          Active ({activeSignals.length})
        </button>
        <button 
          onClick={() => setTab('HISTORY')}
          className={`flex-1 py-3 text-center transition-colors font-medium border-b-2 ${tab === 'HISTORY' ? 'border-[#e5e7eb] text-white' : 'border-transparent text-gray-400 hover:text-gray-200'}`}
        >
          History ({historySignals.length})
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
        {displaySignals.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-gray-500 gap-3">
            <Clock size={32} strokeWidth={1.5} />
            <p>No signals available</p>
          </div>
        ) : (
          displaySignals.map(signal => (
            <SignalCard key={signal.id} signal={signal} />
          ))
        )}
      </div>
    </aside>
  );
};

const SignalCard: React.FC<{ signal: TradingSignal }> = ({ signal }) => {
  const isCall = signal.direction === 'CALL';
  
  return (
    <div className={`bg-[#1A1D24] border border-gray-800 rounded-lg p-4 transition-all hover:border-gray-700 animate-in slide-in-from-left-4 fade-in duration-300 relative overflow-hidden`}>
      {/* Accent Top Line based on Status */}
      <div className={`absolute top-0 left-0 w-full h-1 ${
        signal.status === 'WIN' ? 'bg-[#00ff88]' : 
        signal.status === 'LOSS' ? 'bg-[#ff2e4b]' : 
        isCall ? 'bg-[#00ff88]/50' : 'bg-[#ff2e4b]/50'
      }`} />

      <div className="flex justify-between items-center mb-3">
        <span className="font-bold text-white text-lg tracking-wide">{signal.pair}</span>
        
        {signal.status === 'ACTIVE' ? (
          <span className={`flex items-center gap-1 font-bold px-2 py-1 rounded text-xs ${isCall ? 'bg-[#00ff88]/10 text-[#00ff88]' : 'bg-[#ff2e4b]/10 text-[#ff2e4b]'}`}>
            {isCall ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
            {signal.direction}
          </span>
        ) : (
          <span className={`flex items-center gap-1 font-bold px-2 py-1 rounded text-xs ${signal.status === 'WIN' ? 'bg-[#00ff88]/20 text-[#00ff88]' : 'bg-[#ff2e4b]/20 text-[#ff2e4b]'}`}>
            {signal.status === 'WIN' ? <CheckCircle size={14} /> : <XCircle size={14} />}
            {signal.status}
          </span>
        )}
      </div>

      <div className="grid grid-cols-2 gap-y-2 text-xs mb-3 text-gray-300">
        <div className="flex flex-col">
          <span className="text-gray-500 uppercase text-[10px]">Entry Time</span>
          <span>{format(signal.entryTime, 'HH:mm:ss')}</span>
        </div>
        <div className="flex flex-col text-right">
          <span className="text-gray-500 uppercase text-[10px]">Expiration</span>
          <span>{signal.expirationMinutes} Min</span>
        </div>
        <div className="flex flex-col col-span-2 mt-1">
          <span className="text-gray-500 uppercase text-[10px]">Entry Level</span>
          <span className="font-mono">{signal.priceLevel.toFixed(5)}</span>
        </div>
      </div>

      <div className="bg-[#0F1115] p-2.5 rounded text-xs border border-gray-800">
        <p className="text-gray-300 mb-1 leading-snug">
          <span className="font-semibold text-white">{signal.pattern}</span> identificată.
        </p>
        <p className="text-gray-400 italic text-[11px] leading-snug">{signal.instruction}</p>
      </div>
    </div>
  );
};
