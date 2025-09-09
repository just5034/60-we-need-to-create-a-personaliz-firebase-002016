"use client";

import { useState, useEffect, useRef } from 'react';
import type { StockData } from '@/lib/types';

const MOCK_COMPANY_NAMES: { [key: string]: string } = {
  'AAPL': 'Apple Inc.', 'GOOGL': 'Alphabet Inc.', 'MSFT': 'Microsoft Corp.',
  'AMZN': 'Amazon.com, Inc.', 'TSLA': 'Tesla, Inc.', 'NVDA': 'NVIDIA Corporation',
  'META': 'Meta Platforms, Inc.', 'JPM': 'JPMorgan Chase & Co.', 'V': 'Visa Inc.',
  'JNJ': 'Johnson & Johnson', 'SPY': 'SPDR S&P 500 ETF', 'BTC': 'Bitcoin',
};

const generateOpeningPrice = () => Math.random() * 450 + 50;

export function useStockData(tickers: string[]) {
  const [stockData, setStockData] = useState<Record<string, StockData>>({});
  const tickersRef = useRef(tickers);
  tickersRef.current = tickers;

  useEffect(() => {
    setStockData(currentData => {
      const newData = { ...currentData };
      tickers.forEach(ticker => {
        if (!newData[ticker]) {
          const openingPrice = generateOpeningPrice();
          newData[ticker] = {
            ticker,
            companyName: MOCK_COMPANY_NAMES[ticker.toUpperCase()] || `${ticker.toUpperCase()} Company`,
            price: openingPrice,
            change: 0,
            changePercent: 0,
            openingPrice: openingPrice,
          };
        }
      });
      Object.keys(newData).forEach(ticker => {
        if (!tickers.includes(ticker)) {
          delete newData[ticker];
        }
      });
      return newData;
    });
  }, [tickers]);

  useEffect(() => {
    const interval = setInterval(() => {
      if (tickersRef.current.length === 0) return;

      setStockData(currentData => {
        const newData = { ...currentData };
        tickersRef.current.forEach(ticker => {
          if (newData[ticker]) {
            const stock = newData[ticker];
            const changeFactor = (Math.random() - 0.495) * 0.05;
            const newPrice = Math.max(0.01, stock.price * (1 + changeFactor));
            const change = newPrice - stock.openingPrice;
            const changePercent = (change / stock.openingPrice) * 100;
            
            newData[ticker] = {
              ...stock,
              price: newPrice,
              change: change,
              changePercent: changePercent,
            };
          }
        });
        return newData;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return tickers.map(ticker => stockData[ticker]).filter(Boolean);
}
