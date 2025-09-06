"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import type { Expense } from "@/lib/types";
import { suggestExpenseCategory } from "@/ai/flows/suggest-expense-category";
import { Wand2, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  description: z.string().min(2, {
    message: "Description must be at least 2 characters.",
  }),
  amount: z.coerce.number().positive({
    message: "Amount must be a positive number.",
  }),
  category: z.string().min(2, {
    message: "Category must be at least 2 characters.",
  }),
});

type ExpenseFormProps = {
  addExpense: (expense: Omit<Expense, 'id' | 'date'>) => void;
};

export default function ExpenseForm({ addExpense }: ExpenseFormProps) {
  const [isSuggesting, setIsSuggesting] = useState(false);
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      description: "",
      amount: undefined,
      category: "",
    },
  });

  const handleSuggestCategory = async () => {
    const description = form.getValues("description");
    if (!description) {
      form.setError("description", { type: "manual", message: "Please enter a description first." });
      return;
    }
    setIsSuggesting(true);
    try {
      const result = await suggestExpenseCategory({ description });
      if (result.category) {
        form.setValue("category", result.category.charAt(0).toUpperCase() + result.category.slice(1), { shouldValidate: true });
      }
    } catch (error) {
      console.error("Failed to suggest category:", error);
      toast({
        variant: "destructive",
        title: "AI Suggestion Failed",
        description: "Could not suggest a category. Please enter one manually.",
      });
    } finally {
      setIsSuggesting(false);
    }
  };

  function onSubmit(values: z.infer<typeof formSchema>) {
    addExpense(values);
    form.reset();
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Description</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., Coffee with a friend" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="amount"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Amount ($)</FormLabel>
                <FormControl>
                  <Input type="number" step="0.01" placeholder="e.g., 4.50" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        
        <FormField
          control={form.control}
          name="category"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Category</FormLabel>
              <div className="flex gap-2">
                <FormControl>
                  <Input placeholder="e.g., Food" {...field} />
                </FormControl>
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={handleSuggestCategory}
                  disabled={isSuggesting}
                  className="bg-accent/20 hover:bg-accent/40 border-accent/50 text-accent-foreground/80 hover:text-accent-foreground"
                >
                  {isSuggesting ? <Loader2 className="animate-spin" /> : <Wand2 />}
                  <span className="ml-2 hidden md:inline">Suggest</span>
                </Button>
              </div>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
          Add Expense
        </Button>
      </form>
    </Form>
  );
}
