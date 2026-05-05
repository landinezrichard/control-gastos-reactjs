import { v4 as uuidv4 } from "uuid";
import type { DraftExpense, Expense, Category } from "../types";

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
    }
  | {
      type: "reset-app";
    }
  | {
      type: "add-filter-category";
      payload: { id: Category["id"] };
    };

// Tipo Estado Inicial
export type BudgetState = {
  budget: number;
  modal: boolean;
  expenses: Expense[];
  editingId: Expense["id"];
  currentCategory: Category["id"];
};

const initialBudget = () => {
  const budgetFromLocalStorage = localStorage.getItem("budget");
  return budgetFromLocalStorage ? Number(budgetFromLocalStorage) : 0;
};

const expensesFromLocalStorage = () => {
  const expensesFromLocalStorage = localStorage.getItem("expenses");
  return expensesFromLocalStorage ? JSON.parse(expensesFromLocalStorage) : [];
};

// Estado Inicial
export const initialState: BudgetState = {
  budget: initialBudget(),
  modal: false,
  expenses: expensesFromLocalStorage(),
  editingId: "",
  currentCategory: "",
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
    case "reset-app":
      return {
        ...state,
        budget: 0,
        expenses: [],
      };
    case "add-filter-category":
      return {
        ...state,
        currentCategory: action.payload.id,
      };
    default:
      return state;
  }
};
