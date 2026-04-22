// Tipo acciones
export type BudgetActions = {
  type: "add-budget";
  payload: { budget: number };
};

// Tipo Estado Inicial
export type BudgetState = {
  budget: number;
};

// Estado Inicial
export const initialState: BudgetState = {
  budget: 0,
};

// Reducer
export const budgetReducer = (
  state: BudgetState = initialState,
  action: BudgetActions,
) => {
  switch (action.type) {
    case "add-budget":
      return {
        ...state,
        budget: action.payload.budget,
      };
    default:
      return state;
  }
};
