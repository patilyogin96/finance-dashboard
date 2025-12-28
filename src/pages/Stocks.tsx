import { useState } from "react";
import { fetchStockQuote } from "../api/stocks";
import { useWatchlistStore } from "../store/watchlistStore";
import {
  LineChart,
  Line,
  XAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function Stocks() {
  const [symbol, setSymbol] = useState("");
  const [stock, setStock] = useState<any>(null);
  const addStock = useWatchlistStore((s) => s.addStock);

  const handleSearch = async () => {
    if (!symbol.trim()) return;

    const data = await fetchStockQuote(symbol.toUpperCase());
    setStock(data);
  };

  // Dummy sparkline chart data
  const sample = [
    { x: 1, y: 120 },
    { x: 2, y: 140 },
    { x: 3, y: 135 },
    { x: 4, y: 160 },
    { x: 5, y: 150 },
  ];

  return (
    <div className="space-y-8">

      <h1 className="text-3xl font-semibold">Stock Search</h1>

      {/* Search Bar */}
      <div className="flex gap-3">
        <input
          type="text"
          placeholder="Enter stock symbol (AAPL, INFY, TCS)"
          className="w-80 p-3 rounded-lg border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-zinc-900"
          value={symbol}
          onChange={(e) => setSymbol(e.target.value)}
        />

        <button
          onClick={handleSearch}
          className="px-5 rounded-lg bg-indigo-600 text-white font-medium shadow hover:bg-indigo-700"
        >
          Search
        </button>
      </div>

      {/* Stock Result */}
      {stock && (
        <div className="bg-white dark:bg-zinc-900 p-5 rounded-xl shadow border border-zinc-200 dark:border-zinc-800">

          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-xl font-bold">{stock["01. symbol"]}</h2>
              <p className="text-zinc-500">Price: ₹{stock["05. price"]}</p>
              <p
                className={
                  stock["10. change percent"].startsWith("-")
                    ? "text-red-600"
                    : "text-green-600"
                }
              >
                {stock["10. change percent"]}
              </p>
            </div>

            {/* Add to Watchlist */}
            <button
              className="px-4 py-2 rounded-lg border border-indigo-500 text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900"
              onClick={() =>
                addStock({
                  symbol: stock["01. symbol"],
                  price: parseFloat(stock["05. price"]),
                })
              }
            >
              Add to Watchlist
            </button>
          </div>

          {/* Small Trend Chart */}
          <div className="h-40 mt-6">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={sample}>
                <XAxis dataKey="x" stroke="#999" />
                <Tooltip />
                <Line
                  dataKey="y"
                  type="monotone"
                  stroke="#4f46e5"
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

        </div>
      )}
    </div>
  );
}
