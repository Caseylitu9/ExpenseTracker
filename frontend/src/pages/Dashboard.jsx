import { useState } from "react";

export default function Dashboard() {
  // State for expenses
  const [expenses, setExpenses] = useState([]);
  const [expenseForm, setExpenseForm] = useState({ title: "", amount: "" });

  // State for incomes
  const [incomes, setIncomes] = useState([]);
  const [incomeForm, setIncomeForm] = useState({ title: "", amount: "" });

  // Tab state
  const [activeTab, setActiveTab] = useState("expenses"); // "expenses" | "incomes" | "summary"

  // Handle form changes
  const handleExpenseChange = (e) =>
    setExpenseForm({ ...expenseForm, [e.target.name]: e.target.value });

  const handleIncomeChange = (e) =>
    setIncomeForm({ ...incomeForm, [e.target.name]: e.target.value });

  // Add expense
  const addExpense = (e) => {
    e.preventDefault();
    if (!expenseForm.title || !expenseForm.amount) return;

    const newExpense = {
      id: Date.now(),
      title: expenseForm.title,
      amount: parseFloat(expenseForm.amount),
    };
    setExpenses([...expenses, newExpense]);
    setExpenseForm({ title: "", amount: "" });
  };

  // Add income
  const addIncome = (e) => {
    e.preventDefault();
    if (!incomeForm.title || !incomeForm.amount) return;

    const newIncome = {
      id: Date.now(),
      title: incomeForm.title,
      amount: parseFloat(incomeForm.amount),
    };
    setIncomes([...incomes, newIncome]);
    setIncomeForm({ title: "", amount: "" });
  };

  // Delete functions
  const deleteExpense = (id) =>
    setExpenses(expenses.filter((exp) => exp.id !== id));

  const deleteIncome = (id) =>
    setIncomes(incomes.filter((inc) => inc.id !== id));

  // Totals
  const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  const totalIncomes = incomes.reduce((sum, inc) => sum + inc.amount, 0);
  const balance = totalIncomes - totalExpenses;

  return (
    <div className="h-screen bg-gradient-to-br from-yellow-400 to-red-400">
      {/* Header */}
      <header className="bg-blue-900 text-white p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">Expense Tracker </h1>
        
        <button
          onClick={() => {
            localStorage.removeItem("token");
            window.location.href = "/login";
          }}
          className="bg-red-500 px-4 py-1 rounded-lg shadow"
        >
          Logout
        </button>
      </header>

      <main className="p-6 max-w-3xl mx-auto">
        {/* Tabs */}
        <div className="flex justify-around mb-6">
          <button
            onClick={() => setActiveTab("expenses")}
            className={`px-4 py-2 rounded-lg font-semibold ${
              activeTab === "expenses"
                ? "bg-blue-500 text-white"
                : "bg-gray-200 text-gray-700"
            }`}
          >
            Expenses
          </button>
          <button
            onClick={() => setActiveTab("incomes")}
            className={`px-4 py-2 rounded-lg font-semibold ${
              activeTab === "incomes"
                ? "bg-green-500 text-white"
                : "bg-gray-200 text-gray-700"
            }`}
          >
            Incomes
          </button>
          <button
            onClick={() => setActiveTab("summary")}
            className={`px-4 py-2 rounded-lg font-semibold ${
              activeTab === "summary"
                ? "bg-purple-500 text-white"
                : "bg-gray-200 text-gray-700"
            }`}
          >
            Summary
          </button>
        </div>

        {/* Expenses Tab */}
        {activeTab === "expenses" && (
          <>
            <form
              onSubmit={addExpense}
              className="bg-white shadow-md rounded-2xl p-4 mb-6"
            >
              <h2 className="text-lg font-semibold mb-3">Add Expense</h2>
              <div className="flex gap-3 mb-3">
                <input
                  name="title"
                  value={expenseForm.title}
                  onChange={handleExpenseChange}
                  placeholder="Expense title"
                  className="flex-1 border rounded p-2"
                />
                <input
                  name="amount"
                  type="number"
                  value={expenseForm.amount}
                  onChange={handleExpenseChange}
                  placeholder="Amount"
                  className="w-32 border rounded p-2"
                />
              </div>
              <button className="w-full bg-blue-500 text-white p-2 rounded-lg shadow">
                Add Expense
              </button>
            </form>

            <div className="bg-white shadow-md rounded-2xl p-4">
              <h2 className="text-lg font-semibold mb-3">Expenses</h2>
              {expenses.length === 0 ? (
                <p className="text-gray-500">No expenses yet.</p>
              ) : (
                <ul className="space-y-3">
                  {expenses.map((exp) => (
                    <li
                      key={exp.id}
                      className="flex justify-between items-center border-b pb-2"
                    >
                      <span>{exp.title}</span>
                      <div className="flex items-center gap-3">
                        <span className="font-semibold">KSH {exp.amount}</span>
                        <button
                          onClick={() => deleteExpense(exp.id)}
                          className="text-red-500 hover:underline"
                        >
                          Delete
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </>
        )}

        {/* Incomes Tab */}
        {activeTab === "incomes" && (
          <>
            <form
              onSubmit={addIncome}
              className="bg-white shadow-md rounded-2xl p-4 mb-6"
            >
              <h2 className="text-lg font-semibold mb-3">Add Income</h2>
              <div className="flex gap-3 mb-3">
                <input
                  name="title"
                  value={incomeForm.title}
                  onChange={handleIncomeChange}
                  placeholder="Income source"
                  className="flex-1 border rounded p-2"
                />
                <input
                  name="amount"
                  type="number"
                  value={incomeForm.amount}
                  onChange={handleIncomeChange}
                  placeholder="Amount"
                  className="w-32 border rounded p-2"
                />
              </div>
              <button className="w-full bg-green-500 text-white p-2 rounded-lg shadow">
                Add Income
              </button>
            </form>

            <div className="bg-white shadow-md rounded-2xl p-4">
              <h2 className="text-lg font-semibold mb-3">Income</h2>
              {incomes.length === 0 ? (
                <p className="text-gray-500">No income yet.</p>
              ) : (
                <ul className="space-y-3">
                  {incomes.map((inc) => (
                    <li
                      key={inc.id}
                      className="flex justify-between items-center border-b pb-2"
                    >
                      <span>{inc.title}</span>
                      <div className="flex items-center gap-3">
                        <span className="font-semibold">KSH {inc.amount}</span>
                        <button
                          onClick={() => deleteIncome(inc.id)}
                          className="text-red-500 hover:underline"
                        >
                          Delete
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </>
        )}

        {/* Summary Tab */}
        {activeTab === "summary" && (
          <div className="bg-gray-100 mt-6 p-6 rounded-lg shadow space-y-4 text-center">
            <h3 className="font-bold text-black text-lg">
              Total Expenses: KSH {totalExpenses}
            </h3>
            <h3 className="font-bold text-green-600 text-lg">
              Total Income: KSH {totalIncomes}
            </h3>
            <h3 className="font-bold text-blue-600 text-lg">
              Balance: KSH {balance}
            </h3>
          </div>
        )}
      </main>
    </div>
  );
}
