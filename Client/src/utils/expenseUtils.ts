import type { Expense } from "../types/Expense";

export function getCategoryTotals(
  expenses: Expense[]
): { [key: string]: number } {
  const categoryTotals: { [key: string]: number } = {};

  expenses.forEach((expense) => {
    if (categoryTotals[expense.category]) {
      categoryTotals[expense.category] += expense.amount;
    } else {
      categoryTotals[expense.category] = expense.amount;
    }
  });

  return categoryTotals;
}



export function downloadExpensesCSV(expenses: Expense[]) {
  if (expenses.length === 0) {
    alert("No expenses available to export.");
    return;
  }

  // CSV column headings
  const headers = ["Title", "Amount", "Category", "Date"];

  // Convert each expense into a CSV row
  const rows = expenses.map((expense) => [
    expense.title,
    expense.amount,
    expense.category,
    expense.date,
  ]);

  // Escape commas, quotes and special characters
  const escapeCSV = (value: string | number) => {
    let text = String(value);

    // Prevent spreadsheet formula injection in text fields
    if (/^[\t\r ]*[=+\-@]/.test(text)) {
      text = "'" + text;
    }

    return `"${text.replace(/"/g, '""')}"`;
  };

  // Generate CSV content
  const csvContent = [
    headers.map(escapeCSV).join(","),
    ...rows.map((row) => row.map(escapeCSV).join(",")),
  ].join("\n");

  // Create downloadable file
  const blob = new Blob(["\uFEFF" + csvContent], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = "expense-report.csv";

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  URL.revokeObjectURL(url);
}
export function getFilteredExpenses(
  expenses: Expense[],
  searchText: string,
  selectedCategory: string
): Expense[] {

  return expenses.filter((expense) => {

    // Search filter
    const matchesSearch =
      expense.title
        .toLowerCase()
        .includes(searchText.toLowerCase());

    // Category filter
    const categoryFilter =
      selectedCategory.trim().toLowerCase();

    const matchesCategory =
      categoryFilter === "" ||
      categoryFilter === "all" ||
      categoryFilter === "all categories" ||
      expense.category.toLowerCase() === categoryFilter;

    return matchesSearch && matchesCategory;
  });
}