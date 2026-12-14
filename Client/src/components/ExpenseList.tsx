import type { Expense } from "../types/Expense";
import ExpenseItem from "./ExpenseItem";
import "./ExpenseList.css";
import { getFilteredExpenses } from "../utils/expenseUtils";

type ExpenseListProps = {
  expenses: Expense[];
  searchText: string;
  selectedCategory: string;
  deleteExpense: (index: number) => void;
  editExpense: (index: number) => void;
};

function ExpenseList({
  expenses,
  searchText,
  selectedCategory,
  deleteExpense,
  editExpense,
}: ExpenseListProps) {

  // ==============================
  // Filter Expenses
  // ==============================

  const filteredExpenses = getFilteredExpenses(
  expenses,
  searchText,
  selectedCategory
);


  // ==============================
  // Display
  // ==============================

  return (
    <div className="list-container">

      <h2>📋 Expense List</h2>

     {filteredExpenses.length === 0 ? (

  expenses.length === 0 ? (

    <div className="empty-state">
      <div className="empty-state-icon">💸</div>
      <h3>No expenses yet!</h3>
      <p>
        Start tracking your spending by adding your first expense.
      </p>
    </div>

  ) : (

    <div className="empty-state">
      <div className="empty-state-icon">🔍</div>
      <h3>No matching expenses</h3>
      <p>
        Try changing your search or category filter.
      </p>
    </div>

  )

) : (

        filteredExpenses.map((expense) => {

          // Find the original index
          // so Edit/Delete work correctly
          const originalIndex =
            expenses.indexOf(expense);

          return (
            <ExpenseItem
              key={originalIndex}
              expense={expense}
              index={originalIndex}
              deleteExpense={deleteExpense}
              editExpense={editExpense}
            />
          );
        })

      )}

    </div>
  );
}

export default ExpenseList;