import { useMemo } from "react";
import { useBudget } from "../hooks/useBudget";
import ExpenseDetail from "./ExpenseDetail";

export default function ExpenseList() {
  const { state } = useBudget();

  const isEmpty = useMemo(() => state.expenses.length === 0, [state.expenses]);

  return (
    <div className="mt-10">
      {isEmpty ? (
        <p className="text-center text-gray-600 font-bold text-2xl">
          No hay gastos registrados
        </p>
      ) : (
        <>
          <h2 className="text-center text-gray-600 font-bold text-2xl my-5">
            Listado de Gastos
          </h2>

          {state.expenses.map((expense) => (
            <ExpenseDetail key={expense.id} expense={expense} />
          ))}
        </>
      )}
    </div>
  );
}
