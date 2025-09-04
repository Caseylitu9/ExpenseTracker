import { useState } from "react";
import { Link } from "react-router-dom";

export default function Expense({ expenses, setExpenses }) {
  const [expenseForm, setExpenseForm] = useState({ title: "", amount: "" });

  const handleExpenseChange = (e) =>
    setExpenseForm({ ...expenseForm, [e.target.name]: e.target.value });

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

  const deleteExpense = (id) =>
    setExpenses(expenses.filter((exp) => exp.id !== id));

  return (
    <div className="h-screen bg-gradient-to-br from-yellow-400 to-red-400">
      <header className="bg-blue-900 text-white p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">Expense Tracker</h1>
        <div className="flex gap-4">
            <Link to="/dashboard" className="text-white hover:underline">Dashboard</Link>
            <button
              onClick={() => {
                localStorage.removeItem("token");
                window.location.href = "/login";
              }}
              className="bg-red-500 px-4 py-1 rounded-lg shadow"
            >
              Logout
            </button>
        </div>
      </header>

      <main className="p-6 max-w-3xl mx-auto">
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
      </main>
    </div>
  );
}