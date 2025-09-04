import { Link } from "react-router-dom";

export default function Dashboard() {
  return (
    <div className="h-screen bg-gradient-to-br from-yellow-400 to-red-400">
      {/* Header */}
      <header className="bg-blue-900 text-white p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">DashBoard</h1>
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
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link to="/summary" className="bg-purple-500 text-white p-6 rounded-lg shadow text-center">
            <h2 className="text-2xl font-bold">Summary</h2>
            <p>View your financial overview</p>
          </Link>
          <Link to="/incomes" className="bg-green-500 text-white p-6 rounded-lg shadow text-center">
            <h2 className="text-2xl font-bold">Income</h2>
            <p>Track your earnings</p>
          </Link>
          <Link to="/expenses" className="bg-blue-500 text-white p-6 rounded-lg shadow text-center">
            <h2 className="text-2xl font-bold">Expenses</h2>
            <p>Track your spending</p>
          </Link>
        </div>
      </main>
    </div>
  );
}