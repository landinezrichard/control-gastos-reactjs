import { useMemo } from "react";
import type { Expense } from "../types";
import { formatDate } from "../helpers";
import AmountDisplay from "./AmountDisplay";
import { categories } from "../data/categories";

type ExpenseDetailProps = {
  expense: Expense;
};

export default function ExpenseDetail({ expense }: ExpenseDetailProps) {
  const categoryInfo = useMemo(() => {
    return categories.filter((cat) => cat.id === expense.category)[0];
  }, [expense]);

  return (
    <div className="bg-white shadow-lg p-10 w-full border-b border-gray-200 flex items-center gap-5">
      <div>
        <img
          src={`/icono_${categoryInfo.icon}.svg`}
          alt="icono gasto"
          className="w-20"
        />
      </div>

      <div className="flex-1 space-y-2">
        <p className="text-sm font-bold uppercase text-slate-500">
          {categoryInfo.name}
        </p>
        <p>{expense.expenseName}</p>
        <p className="text-slate-600 text-sm">
          {formatDate(expense.date!.toString())}
        </p>
      </div>

      <AmountDisplay amount={expense.amount} />
    </div>
  );
}
