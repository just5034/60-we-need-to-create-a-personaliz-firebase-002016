"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { PlusCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";


const formSchema = z.object({
  ticker: z.string().min(1, {
    message: "Ticker cannot be empty.",
  }).max(5, {
    message: "Ticker cannot be more than 5 characters.",
  }).regex(/^[A-Z]+$/, {
    message: "Ticker must be uppercase letters.",
  }),
});

interface AddStockFormProps {
  onAddStock: (ticker: string) => void;
}

export function AddStockForm({ onAddStock }: AddStockFormProps) {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      ticker: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    onAddStock(values.ticker);
    toast({
      title: "Stock Added",
      description: `${values.ticker} has been added to your watchlist.`,
    });
    form.reset();
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex gap-2">
        <FormField
          control={form.control}
          name="ticker"
          render={({ field }) => (
            <FormItem className="flex-grow">
              <FormControl>
                <Input placeholder="e.g. AAPL" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" variant="outline">
          <PlusCircle className="mr-2 h-4 w-4" /> Add
        </Button>
      </form>
    </Form>
  );
}
