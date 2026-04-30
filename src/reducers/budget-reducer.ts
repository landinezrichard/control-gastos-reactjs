import { v4 as uuidv4 } from "uuid";
import type { DraftExpense, Expense } from "../types";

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
    }
  | {
      type: "add-expense";
      payload: { expense: DraftExpense };
    }
  | {
      type: "remove-expense";
      payload: { id: Expense["id"] };
    }
  | {
      type: "get-expense-by-id";
      payload: { id: Expense["id"] };
    }
  | {
      type: "update-expense";
      payload: { expense: Expense };
    };

// Tipo Estado Inicial
export type BudgetState = {
  budget: number;
  modal: boolean;
  expenses: Expense[];
  editingId: Expense["id"];
};

// Estado Inicial
export const initialState: BudgetState = {
  budget: 0,
  modal: false,
  expenses: [],
  editingId: "",
};

const createExpense = (draftExpense: DraftExpense): Expense => {
  return {
    ...draftExpense,
    id: uuidv4(),
  };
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
        editingId: "",
      };
    case "add-expense":
      const expense = createExpense(action.payload.expense);
      return {
        ...state,
        expenses: [...state.expenses, expense],
        modal: false,
      };
    case "remove-expense":
      return {
        ...state,
        expenses: state.expenses.filter((e) => e.id !== action.payload.id),
      };
    case "get-expense-by-id":
      return {
        ...state,
        editingId: action.payload.id,
        modal: true,
      };
    case "update-expense":
      return {
        ...state,
        expenses: state.expenses.map((expense) =>
          expense.id === action.payload.expense.id
            ? action.payload.expense
            : expense,
        ),
        modal: false,
        editingId: "",
      };
    default:
      return state;
  }
};
