"use client";

import { useState } from 'react';
import { useLocalStorage } from '@/hooks/use-local-storage';
import { useStockData } from '@/hooks/use-stock-data';
import { AddStockForm } from '@/components/add-stock-form';
import { StockWatchlist } from '@/components/stock-watchlist';
import { SentimentAnalysisDialog } from '@/components/sentiment-analysis-dialog';
import { StockTickerBar } from '@/components/stock-ticker-bar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

export default function Home() {
  const [watchlist, setWatchlist] = useLocalStorage<string[]>('watchlist', ['AAPL', 'GOOGL', 'TSLA', 'NVDA', 'MSFT', 'AMZN']);
  const stocks = useStockData(watchlist);
  const [selectedStock, setSelectedStock] = useState<string | null>(null);

  const handleAddStock = (ticker: string) => {
    const upperTicker = ticker.toUpperCase();
    if (!watchlist.includes(upperTicker)) {
      setWatchlist([...watchlist, upperTicker]);
    }
  };

  const handleRemoveStock = (ticker: string) => {
    setWatchlist(watchlist.filter(t => t !== ticker));
  };
  
  const performance = stocks.reduce(
    (acc, stock) => {
      if (stock.change > 0) acc.up++;
      else if (stock.change < 0) acc.down++;
      else acc.same++;
      return acc;
    },
    { up: 0, down: 0, same: 0 }
  );

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <header className="container mx-auto px-4 py-8">
        <h1 className="text-5xl font-extrabold tracking-tight bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          MarketMovers
        </h1>
        <p className="text-muted-foreground mt-2 text-lg">Your personalized stock tracking tool.</p>
      </header>

      <main className="container mx-auto px-4 flex-grow pb-32">
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-8">
            <Card className="border-border/60 shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl">My Watchlist</CardTitle>
              </CardHeader>
              <CardContent>
                <StockWatchlist
                  stocks={stocks}
                  onRemoveStock={handleRemoveStock}
                  onSelectStock={setSelectedStock}
                />
              </CardContent>
            </Card>
          </div>

          <div className="space-y-8">
            <Card className="border-border/60 shadow-lg">
              <CardHeader>
                <CardTitle>Add Stock</CardTitle>
                <CardDescription>Enter a ticker symbol to track.</CardDescription>
              </CardHeader>
              <CardContent>
                <AddStockForm onAddStock={handleAddStock} />
              </CardContent>
            </Card>
            <Card className="border-border/60 shadow-lg">
              <CardHeader>
                <CardTitle>Performance Overview</CardTitle>
                <CardDescription>A summary of your watchlist.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Stocks Up</span>
                  <div className="flex items-center gap-2 font-semibold text-green-400">
                    <TrendingUp className="h-5 w-5" />
                    <span>{performance.up}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Stocks Down</span>
                  <div className="flex items-center gap-2 font-semibold text-red-400">
                    <TrendingDown className="h-5 w-5" />
                    <span>{performance.down}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Unchanged</span>
                  <div className="flex items-center gap-2 font-semibold text-gray-500">
                    <Minus className="h-5 w-5" />
                    <span>{performance.same}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <StockTickerBar stocks={stocks} />
      
      <SentimentAnalysisDialog
        ticker={selectedStock}
        open={!!selectedStock}
        onOpenChange={(isOpen) => !isOpen && setSelectedStock(null)}
      />
    </div>
  );
}
