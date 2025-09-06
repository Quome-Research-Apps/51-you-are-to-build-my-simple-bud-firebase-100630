"use client";

import type { Expense } from "@/lib/types";
import { Skeleton } from "@/components/ui/skeleton";
import { AnimatePresence, motion } from "framer-motion";
import ExpenseItem from "./expense-item";

type ExpenseListProps = {
  expenses: Expense[];
  loading: boolean;
};

export default function ExpenseList({ expenses, loading }: ExpenseListProps) {
  if (loading) {
    return (
      <div className="space-y-4">
        {[...Array(3)].map((_, i) => (
          <Skeleton key={i} className="h-20 w-full rounded-lg" />
        ))}
      </div>
    );
  }

  if (expenses.length === 0) {
    return (
      <div className="text-center py-10 text-muted-foreground border-2 border-dashed rounded-lg">
        <p className="font-medium">No expenses logged yet.</p>
        <p className="text-sm">Start by adding a new expense above.</p>
      </div>
    );
  }

  return (
    <ul className="space-y-3">
      <AnimatePresence initial={false}>
        {expenses.map((expense, index) => (
          <motion.li
            key={expense.id}
            layout
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, x: -50, transition: { duration: 0.2 } }}
            transition={{ 
              duration: 0.4, 
              delay: index * 0.05,
              type: "spring",
              stiffness: 260,
              damping: 20,
            }}
          >
            <ExpenseItem expense={expense} />
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  );
}
