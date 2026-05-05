import { useMemo } from "react";
import { useBudget } from "../hooks/useBudget";
import ExpenseDetail from "./ExpenseDetail";

export default function ExpenseList() {
  const { state } = useBudget();

  const filteredExpenses = state.currentCategory
    ? state.expenses.filter(
        (expense) => expense.category === state.currentCategory,
      )
    : state.expenses;

  const isEmpty = useMemo(
    () => filteredExpenses.length === 0,
    [filteredExpenses],
  );

  return (
    <div className="mt-10">
      {isEmpty ? (
        <p className="text-center text-gray-600 font-bold text-2xl">
          No hay gastos registrados
        </p>
      ) : (
        <div className="bg-white shadow-lg rounded-lg pt-2.5">
          <h2 className="text-center text-gray-600 font-bold text-2xl my-5">
            Listado de Gastos
          </h2>

          {filteredExpenses.map((expense) => (
            <ExpenseDetail key={expense.id} expense={expense} />
          ))}
        </div>
      )}
    </div>
  );
}
