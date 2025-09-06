"use client";

import ExpenseForm from "@/components/expense-form";
import ExpenseList from "@/components/expense-list";
import TotalExpenses from "@/components/total-expenses";
import { useExpenses } from "@/hooks/use-expenses";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Logo from "@/components/logo";

export default function Home() {
  const { expenses, addExpense, totalExpenses, loading } = useExpenses();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="py-8">
        <div className="container mx-auto max-w-2xl px-4 flex items-center justify-center space-x-3">
          <Logo className="h-10 w-10 text-primary" />
          <h1 className="text-4xl font-bold tracking-tighter text-center font-headline">
            Penny Pincher
          </h1>
        </div>
      </header>
      <main className="container mx-auto max-w-2xl px-4 pb-12">
        <div className="space-y-8">
          <Card className="overflow-hidden shadow-lg">
            <CardHeader>
              <CardTitle className="font-headline">Log a New Expense</CardTitle>
            </CardHeader>
            <CardContent>
              <ExpenseForm addExpense={addExpense} />
            </CardContent>
          </Card>
          
          <TotalExpenses total={totalExpenses} loading={loading} />

          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="font-headline">Expense History</CardTitle>
            </CardHeader>
            <CardContent>
              <ExpenseList expenses={expenses} loading={loading} />
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
