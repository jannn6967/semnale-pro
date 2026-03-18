import React, { useEffect, useRef, memo } from 'react';

interface TradingViewWidgetProps {
  symbol: string;
  theme?: 'dark' | 'light';
  interval?: string;
  hideSideToolbar?: boolean;
}

const TradingViewWidget: React.FC<TradingViewWidgetProps> = ({ 
  symbol, 
  theme = 'dark', 
  interval = '1',
  hideSideToolbar = true 
}) => {
  const containerId = `tv_chart_${symbol.replace(/[^a-zA-Z]/g, '')}_${Math.random().toString(36).substring(7)}`;
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Inject the TradingView script if not already present
    if (!document.getElementById('tv-script-advanced')) {
      const script = document.createElement('script');
      script.id = 'tv-script-advanced';
      script.src = 'https://s3.tradingview.com/tv.js';
      script.async = true;
      document.body.appendChild(script);
    }

    const initWidget = () => {
      if (typeof window !== 'undefined' && (window as any).TradingView) {
        new (window as any).TradingView.widget({
          autosize: true,
          symbol: `FX:${symbol}`,
          interval: interval,
          timezone: 'Etc/UTC',
          theme: theme,
          style: '1',
          locale: 'en',
          enable_publishing: false,
          hide_side_toolbar: hideSideToolbar,
          allow_symbol_change: true,
          container_id: containerId,
          backgroundColor: '#0F1115', // matching our antracit theme
          gridColor: '#1A1D24',
          hide_top_toolbar: false,
        });
      }
    };

    // If script is already loaded, init immediately. Else wait for load.
    if ((window as any).TradingView) {
      setTimeout(initWidget, 100);
    } else {
      const scriptElement = document.getElementById('tv-script-advanced');
      if (scriptElement) {
        scriptElement.addEventListener('load', initWidget);
        return () => scriptElement.removeEventListener('load', initWidget);
      }
    }
  }, [symbol, interval, containerId]);

  return (
    <div className="w-full h-full relative" id={containerId} ref={containerRef}>
      <div className="absolute inset-0 flex items-center justify-center bg-[#0F1115] z-[-1]">
        <span className="text-gray-500 animate-pulse">Loading Chart...</span>
      </div>
    </div>
  );
};

export default memo(TradingViewWidget);
