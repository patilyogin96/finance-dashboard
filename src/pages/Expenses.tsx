import { useState } from "react";
import { useExpenseStore } from "../store/expenseStore";
import {
  BarChart,
  Bar,
  XAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function Expenses() {
  const addExpense = useExpenseStore((s) => s.addExpense);
  const expenses = useExpenseStore((s) => s.expenses);

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");

  const handleAdd = () => {
    if (!title || !amount) return;

    addExpense({
      id: Date.now(),
      title,
      amount: parseFloat(amount),
      category,
      date: new Date().toISOString(),
    });

    setTitle("");
    setAmount("");
  };

  // Group expenses by category
  const categoryTotals = Object.values(
    expenses.reduce((acc: any, e) => {
      const cat = e.category;
      acc[cat] = acc[cat] || { category: cat, amount: 0 };
      acc[cat].amount += e.amount;
      return acc;
    }, {})
  );

  return (
    <div className="space-y-10">

      <h1 className="text-3xl font-semibold">Expenses</h1>

      {/* Add Expense Form */}
      <div className="bg-white dark:bg-zinc-900 p-6 rounded-xl shadow border border-zinc-200 dark:border-zinc-800 space-y-4">

        <h2 className="text-xl font-semibold">Add Expense</h2>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">

          <input
            type="text"
            placeholder="Title (e.g., Groceries)"
            className="p-3 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <input
            type="number"
            placeholder="Amount"
            className="p-3 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />

          <select
            className="p-3 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option>Food</option>
            <option>Travel</option>
            <option>Shopping</option>
            <option>Bills</option>
            <option>Entertainment</option>
          </select>

          <button
            onClick={handleAdd}
            className="rounded-lg bg-indigo-600 text-white font-medium shadow hover:bg-indigo-700"
          >
            Add
          </button>
        </div>
      </div>

      {/* List of Expenses */}
      <div className="bg-white dark:bg-zinc-900 p-6 rounded-xl shadow border border-zinc-200 dark:border-zinc-800">

        <h2 className="text-xl font-semibold mb-4">Recent Expenses</h2>

        {expenses.length === 0 && (
          <p className="text-zinc-500">No expenses added yet.</p>
        )}

        <ul className="space-y-4">
          {expenses.map((e) => (
            <li
              key={e.id}
              className="p-4 rounded-lg bg-zinc-50 dark:bg-zinc-800 flex justify-between"
            >
              <div>
                <p className="font-semibold">{e.title}</p>
                <p className="text-sm text-zinc-500">{e.category}</p>
              </div>

              <p className="font-semibold">₹{e.amount}</p>
            </li>
          ))}
        </ul>
      </div>

      {/* Chart */}
      <div className="bg-white dark:bg-zinc-900 p-6 rounded-xl shadow border border-zinc-200 dark:border-zinc-800">
        <h2 className="text-xl font-semibold mb-4">Spending by Category</h2>

        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={categoryTotals}>
              <XAxis dataKey="category" stroke="#888" />
              <Tooltip />
              <Bar dataKey="amount" fill="#4f46e5" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
}
