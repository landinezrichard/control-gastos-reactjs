import { useReducer, createContext } from "react";
import { initialState, budgetReducer } from "../reducers/budget-reducer.ts";
import type { BudgetActions, BudgetState } from "../reducers/budget-reducer.ts";
import type { Dispatch, ReactNode } from "react";

type BudgetContextProps = {
  state: BudgetState;
  dispatch: Dispatch<BudgetActions>;
};

type BudgetProviderProps = {
  children: ReactNode;
};

// Crear el contexto
export const BudgetContext = createContext<BudgetContextProps>(null!);

export const BudgetProvider = ({ children }: BudgetProviderProps) => {
  const [state, dispatch] = useReducer(budgetReducer, initialState);

  return (
    <BudgetContext.Provider value={{ state, dispatch }}>
      {children}
    </BudgetContext.Provider>
  );
};
