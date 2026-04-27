import { useState, useMemo } from "react";
import type { ChangeEvent, SubmitEvent } from "react";
import { useBudget } from "../hooks/useBudget";

export default function BudgetForm() {
  const [budget, setBudget] = useState(0);
  const { dispatch } = useBudget();

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setBudget(Number(e.target.value));
  };

  const isValid = useMemo(() => {
    return isNaN(budget) || budget <= 0;
  }, [budget]);

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    dispatch({ type: "add-budget", payload: { budget } });
  };

  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
      <div className="flex flex-col space-y-5">
        <label
          htmlFor="budget"
          className="text-4xl text-blue-600 font-bold text-center"
        >
          Definir Presupuesto
        </label>
        <input
          type="number"
          id="budget"
          name="budget"
          className="w-full bg-white border border-gray-200 p-2"
          placeholder="Ingrese su presupuesto mensual"
          value={budget}
          onChange={handleChange}
        />
      </div>

      <input
        type="submit"
        value="Guardar Presupuesto"
        className="w-full bg-blue-600 text-white p-2 uppercase font-black cursor-pointer hover:bg-blue-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        disabled={isValid}
      />
    </form>
  );
}
