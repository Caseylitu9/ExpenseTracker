import { Link } from "react-router-dom";

export default function Summary({ expenses, incomes }) {
    const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0);
    const totalIncomes = incomes.reduce((sum, inc) => sum + inc.amount, 0);
    const balance = totalIncomes - totalExpenses;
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
        </main>
    </div>
  );
}