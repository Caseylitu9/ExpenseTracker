import { Link } from "react-router-dom";
import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function Dashboard() {
  const data = {
    labels: ['Income', 'Expenses'],
    datasets: [
      {
        label: 'Amount',
        data: [1200, 800], //dummy data
        backgroundColor: [
          'rgba(75, 192, 192, 0.2)',
          'rgba(255, 99, 132, 0.2)',
        ],
        borderColor: [
          'rgba(75, 192, 192, 1)',
          'rgba(255, 99, 132, 1)',
        ],
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
  };

  return (
    <div
      className="h-screen w-screen bg-cover bg-center relative"
      style={{ backgroundImage: "url('/budget.jpg')" }}
    >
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
          <Link to="/incomes" className="bg-green-500 text-white p-6 rounded-lg shadow text-center">
            <h2 className="text-2xl font-bold">Income</h2>
            <p>Track your earnings</p>
          </Link>
          <Link to="/expenses" className="bg-blue-500 text-white p-6 rounded-lg shadow text-center">
            <h2 className="text-2xl font-bold">Expenses</h2>
            <p>Track your spending</p>
          </Link>
          <Link to="/summary" className="bg-purple-500 text-white p-6 rounded-lg shadow text-center">
            <h2 className="text-2xl font-bold">Summary</h2>
            <p>View your financial overview</p>
          </Link>
        </div>
        <div className="mt-6 bg-white p-6 rounded-lg shadow">
          <h2 className="text-2xl font-bold mb-4">Income vs. Expenses</h2>
          <div className="relative h-[40vh]">
            <Bar data={data} options={options} />
          </div>
        </div>
      </main>
    </div>
  );
}