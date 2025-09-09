'use client';

import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal } from 'lucide-react';
import { analyzeStockSentiment } from '@/ai/flows/real-time-stock-sentiment-analysis';

interface Props {
  ticker: string | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function SentimentAnalysisDialog({ ticker, open, onOpenChange }: Props) {
  const [sentiment, setSentiment] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (ticker && open) {
      const fetchSentiment = async () => {
        setIsLoading(true);
        setError(null);
        setSentiment(null);
        try {
          const result = await analyzeStockSentiment({ ticker });
          setSentiment(result.sentiment);
        } catch (e) {
          setError('Failed to fetch sentiment analysis. Please try again later.');
          console.error(e);
        } finally {
          setIsLoading(false);
        }
      };
      fetchSentiment();
    }
  }, [ticker, open]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>AI Sentiment Analysis for ${ticker}</DialogTitle>
          <DialogDescription>
            Real-time analysis based on recent social media sentiment.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4 min-h-[100px]">
          {isLoading && (
            <div className="space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          )}
          {error && (
             <Alert variant="destructive">
              <Terminal className="h-4 w-4" />
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
          {sentiment && <p className="text-sm text-foreground/90 leading-relaxed animate-in fade-in duration-500">{sentiment}</p>}
        </div>
      </DialogContent>
    </Dialog>
  );
}
