'use client';
import type { StockData } from '@/lib/types';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { cn } from '@/lib/utils';

export function StockTickerBar({ stocks }: { stocks: StockData[] }) {
  if (stocks.length === 0) {
    return null;
  }

  // Duplicate the stocks to create a seamless loop effect, ensuring there's enough content to scroll.
  const extendedStocks = stocks.length > 0 ? [...stocks, ...stocks, ...stocks, ...stocks] : [];

  return (
    <div className="fixed bottom-0 left-0 right-0 h-16 bg-card/80 backdrop-blur-sm border-t border-border/60 overflow-hidden z-10">
      <div className="w-full h-full flex items-center">
        <div className="flex animate-marquee whitespace-nowrap hover:[animation-play-state:paused]">
          {extendedStocks.map((stock, index) => (
            <div key={`${stock.ticker}-${index}`} className="flex items-center mx-6 text-sm flex-shrink-0">
              <span className="font-bold text-lg">{stock.ticker}</span>
              <span className="ml-3 mr-2 text-lg">${stock.price.toFixed(2)}</span>
              <div
                className={cn(
                  'flex items-center text-xs font-semibold',
                  stock.change >= 0 ? 'text-green-400' : 'text-red-400'
                )}
              >
                {stock.change >= 0 ? <TrendingUp className="h-4 w-4 mr-1" /> : <TrendingDown className="h-4 w-4 mr-1" />}
                <span>{stock.change.toFixed(2)}</span>
                <span className="ml-2">({stock.changePercent.toFixed(2)}%)</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
