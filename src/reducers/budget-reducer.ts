// Tipo acciones
export type BudgetActions =
  | {
      type: "add-budget";
      payload: { budget: number };
    }
  | {
      type: "show-modal";
    }
  | {
      type: "close-modal";
    };

// Tipo Estado Inicial
export type BudgetState = {
  budget: number;
  modal: boolean;
};

// Estado Inicial
export const initialState: BudgetState = {
  budget: 0,
  modal: false,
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
    case "show-modal":
      return {
        ...state,
        modal: true,
      };
    case "close-modal":
      return {
        ...state,
        modal: false,
      };
    default:
      return state;
  }
};
