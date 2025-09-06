import type { Expense } from "@/lib/types";
import { Card, CardContent } from "@/components/ui/card";
import { getIconForCategory } from "@/components/icons";
import { format } from 'date-fns';

type ExpenseItemProps = {
  expense: Expense;
};

export default function ExpenseItem({ expense }: ExpenseItemProps) {
  const Icon = getIconForCategory(expense.category);
  const formattedAmount = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(expense.amount);
  const formattedDate = format(new Date(expense.date), "MMM d, yyyy");

  return (
    <Card className="bg-card/80 backdrop-blur-sm transition-all hover:shadow-md hover:bg-card">
      <CardContent className="p-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4 overflow-hidden">
          <div className="p-3 rounded-full bg-primary/10 text-primary shrink-0">
            <Icon className="h-6 w-6" />
          </div>
          <div className="overflow-hidden">
            <p className="font-semibold truncate">{expense.description}</p>
            <p className="text-sm text-muted-foreground">
              {expense.category} &middot; {formattedDate}
            </p>
          </div>
        </div>
        <div className="font-bold text-lg text-right shrink-0">
          {formattedAmount}
        </div>
      </CardContent>
    </Card>
  );
}
