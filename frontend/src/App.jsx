import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { useState } from 'react';
import Signup from './pages/Signup';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Expense from './pages/Expense';
import Income from './pages/Income';
import Summary from './pages/Summary';

function App() {
  const [expenses, setExpenses] = useState([]);
  const [incomes, setIncomes] = useState([]);

  return (
    <BrowserRouter>
      <Routes>
        {
          /* Default route shows Dashboard*/}
        <Route path="/" element={<Dashboard />} />
        <Route path="/dashboard" element={<Dashboard />} />
        {/*  Auth routes */}
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        {/*  App routes */}
        <Route path="/expenses" element={<Expense expenses={expenses} setExpenses={setExpenses} />} />
        <Route path="/incomes" element={<Income incomes={incomes} setIncomes={setIncomes} />} />
        <Route path="/summary" element={<Summary expenses={expenses} incomes={incomes} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
