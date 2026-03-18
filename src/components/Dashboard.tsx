import React from 'react';
import { useSignalStore } from '../store/useSignalStore';
import TradingViewWidget from './TradingViewWidget';
import { Sidebar } from './Sidebar';

export const Dashboard: React.FC = () => {
  const activeCharts = useSignalStore(state => state.activeCharts);

  return (
    <div className="flex h-screen w-full bg-[#0F1115] overflow-hidden">
      {/* Sidebar for Signals */}
      <Sidebar />

      {/* Main Multi-Chart Area */}
      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-16 border-b border-gray-800 bg-[#1A1D24] px-6 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-4">
            <h2 className="text-lg font-bold text-gray-200 uppercase tracking-wider">Multi-Chart Terminal</h2>
            <div className="flex bg-[#0F1115] p-1 rounded-md border border-gray-800">
              <span className="px-3 py-1 text-xs text-[#00ff88] font-bold">LIVE DATA</span>
              <span className="px-3 py-1 text-xs text-gray-400 border-l border-gray-800">Latency: 12ms</span>
            </div>
          </div>
          <div className="text-xs text-gray-400 flex items-center gap-2">
            Multi-Pair Active Status <span className="w-2 h-2 rounded-full bg-[#00ff88] animate-pulse"></span>
          </div>
        </header>

        {/* 2x2 Grid for 4 Charts */}
        <div className="flex-1 p-4 grid grid-cols-2 grid-rows-2 gap-4">
          {activeCharts.slice(0, 4).map((pair, idx) => (
            <div key={`chart-slot-${idx}-${pair}`} className="rounded-lg overflow-hidden border border-gray-800 shadow-lg relative bg-[#1A1D24] flex flex-col group">
              <div className="h-10 bg-[#1A1D24] border-b border-gray-800 flex items-center px-4 justify-between z-10 relative">
                 <div className="flex items-center gap-2">
                   <select 
                     className="bg-[#0F1115] text-white text-xs font-bold border border-gray-700 rounded px-2 py-1 outline-none cursor-pointer focus:border-[#00ff88]"
                     value={pair}
                     onChange={(e) => {
                       const newCharts = [...activeCharts];
                       newCharts[idx] = e.target.value as any;
                       useSignalStore.getState().setActiveCharts(newCharts);
                     }}
                   >
                     {/* Simplificat pentru demo */}
                     <option value="EURUSD">EURUSD</option>
                     <option value="GBPUSD">GBPUSD</option>
                     <option value="USDJPY">USDJPY</option>
                     <option value="AUDUSD">AUDUSD</option>
                     <option value="NZDUSD">NZDUSD</option>
                     <option value="XAUUSD">XAUUSD</option>
                     <option value="USDCAD">USDCAD</option>
                     <option value="USDCHF">USDCHF</option>
                   </select>
                   <span className="text-[10px] bg-gray-800 px-1.5 py-0.5 rounded text-gray-300">TV Custom</span>
                 </div>
                 <span className="text-[10px] text-[#00ff88] uppercase opacity-70 flex items-center gap-1 group-hover:opacity-100 transition-opacity">
                    Analysis Active
                 </span>
              </div>
              <div className="flex-1 relative">
                <TradingViewWidget symbol={pair} interval="1" />
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};
