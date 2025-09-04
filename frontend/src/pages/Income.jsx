import { useState } from "react";
import { Link } from "react-router-dom";

export default function Income({ incomes, setIncomes }) {
  const [incomeForm, setIncomeForm] = useState({ title: "", amount: "" });

  const handleIncomeChange = (e) =>
    setIncomeForm({ ...incomeForm, [e.target.name]: e.target.value });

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

  const deleteIncome = (id) =>
    setIncomes(incomes.filter((inc) => inc.id !== id));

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
      </main>
    </div>
  );
}