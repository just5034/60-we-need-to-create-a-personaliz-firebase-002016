"use client"

import * as React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Trash2, Bot } from 'lucide-react';
import { type StockData } from '@/lib/types';
import { cn } from '@/lib/utils';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

interface StockWatchlistProps {
  stocks: StockData[];
  onRemoveStock: (ticker: string) => void;
  onSelectStock: (ticker: string) => void;
}

const usePrevious = <T extends unknown>(value: T): T | undefined => {
  const ref = React.useRef<T>();
  React.useEffect(() => {
    ref.current = value;
  });
  return ref.current;
};

function StockRow({ stock, onRemoveStock, onSelectStock }: { stock: StockData; onRemoveStock: (ticker: string) => void; onSelectStock: (ticker: string) => void; }) {
  const [flash, setFlash] = React.useState<'up' | 'down' | ''>('');
  const prevPrice = usePrevious(stock.price);

  React.useEffect(() => {
    if (prevPrice !== undefined && prevPrice !== stock.price) {
      setFlash(stock.price > prevPrice ? 'up' : 'down');
      const timer = setTimeout(() => setFlash(''), 700);
      return () => clearTimeout(timer);
    }
  }, [stock.price, prevPrice]);

  const priceColor = stock.change >= 0 ? 'text-green-400' : 'text-red-400';
  const flashBg = flash === 'up' ? 'bg-green-500/20' : flash === 'down' ? 'bg-red-500/20' : '';

  return (
    <TableRow className="transition-colors duration-200">
      <TableCell>
        <div className="font-bold text-lg">{stock.ticker}</div>
        <div className="text-xs text-muted-foreground truncate max-w-[150px]">{stock.companyName}</div>
      </TableCell>
      <TableCell className={cn('text-right font-mono text-lg transition-colors duration-700', flashBg)}>
        ${stock.price.toFixed(2)}
      </TableCell>
      <TableCell className={cn('text-right font-mono', priceColor)}>
        {stock.change.toFixed(2)}
      </TableCell>
      <TableCell className={cn('text-right', priceColor)}>
        <Badge variant={stock.change >= 0 ? "default" : "destructive"} className={cn(
          stock.change >= 0 ? 'bg-green-600/80 text-green-50' : 'bg-red-600/80 text-red-50'
        )}>
          {stock.changePercent.toFixed(2)}%
        </Badge>
      </TableCell>
      <TableCell className="text-right">
        <TooltipProvider>
          <div className="flex gap-2 justify-end">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" onClick={() => onSelectStock(stock.ticker)}>
                  <Bot className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>AI Sentiment Analysis</p>
              </TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" onClick={() => onRemoveStock(stock.ticker)}>
                  <Trash2 className="h-4 w-4 text-destructive/80" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Remove from Watchlist</p>
              </TooltipContent>
            </Tooltip>
          </div>
        </TooltipProvider>
      </TableCell>
    </TableRow>
  );
}


export function StockWatchlist({ stocks, onRemoveStock, onSelectStock }: StockWatchlistProps) {
  if (stocks.length === 0) {
    return (
      <div className="text-center py-10 border-2 border-dashed border-border rounded-lg">
        <p className="text-muted-foreground">Your watchlist is empty.</p>
        <p className="text-sm text-muted-foreground/80">Add a stock to get started.</p>
      </div>
    );
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Symbol</TableHead>
          <TableHead className="text-right">Price</TableHead>
          <TableHead className="text-right">Change</TableHead>
          <TableHead className="text-right">% Change</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {stocks.map((stock) => (
          <StockRow key={stock.ticker} stock={stock} onRemoveStock={onRemoveStock} onSelectStock={onSelectStock} />
        ))}
      </TableBody>
    </Table>
  )
}
