import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const sampleData = [
  { day: "Mon", value: 120 },
  { day: "Tue", value: 200 },
  { day: "Wed", value: 150 },
  { day: "Thu", value: 180 },
  { day: "Fri", value: 220 },
];

export default function Dashboard() {
  return (
    <div className="space-y-8">

      {/* Heading */}
      <h1 className="text-3xl font-semibold">Dashboard Overview</h1>


      {/* Top Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-zinc-900 p-5 rounded-xl shadow border border-zinc-200 dark:border-zinc-800">
          <p className="text-zinc-500 text-sm">Portfolio Value</p>
          <h2 className="text-2xl font-bold mt-2">₹3,42,500</h2>
        </div>

        <div className="bg-white dark:bg-zinc-900 p-5 rounded-xl shadow border border-zinc-200 dark:border-zinc-800">
          <p className="text-zinc-500 text-sm">Today's Profit</p>
          <h2 className="text-2xl font-bold mt-2 text-green-600">+₹4,520</h2>
        </div>

        <div className="bg-white dark:bg-zinc-900 p-5 rounded-xl shadow border border-zinc-200 dark:border-zinc-800">
          <p className="text-zinc-500 text-sm">Top Performing Stock</p>
          <h2 className="text-lg font-semibold mt-2">INFY +3.2%</h2>
        </div>

        <div className="bg-white dark:bg-zinc-900 p-5 rounded-xl shadow border border-zinc-200 dark:border-zinc-800">
          <p className="text-zinc-500 text-sm">Top Cryptocurrency</p>
          <h2 className="text-lg font-semibold mt-2">BTC +2.5%</h2>
        </div>
      </div>


      {/* Chart + Crypto Mini List */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Line Chart */}
        <div className="bg-white dark:bg-zinc-900 p-5 rounded-xl shadow border border-zinc-200 dark:border-zinc-800 col-span-2">
          <h2 className="text-lg font-semibold mb-4">Portfolio Trend</h2>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={sampleData}>
                <XAxis dataKey="day" stroke="#888" />
                <YAxis stroke="#888" />
                <Tooltip />
                <Line type="monotone" dataKey="value" stroke="#4f46e5" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>

        </div>

        {/* Crypto mini-list */}
        <div className="bg-white dark:bg-zinc-900 p-5 rounded-xl shadow border border-zinc-200 dark:border-zinc-800">
          <h2 className="text-lg font-semibold mb-4">Top Cryptos</h2>

          <div className="space-y-4">
            {[
              { symbol: "BTC", price: "₹56,00,000", change: "+2.5%" },
              { symbol: "ETH", price: "₹3,40,000", change: "+1.8%" },
              { symbol: "SOL", price: "₹7,800", change: "-0.8%" },
            ].map((c) => (
              <div key={c.symbol} className="flex items-center justify-between p-3 rounded-lg bg-zinc-50 dark:bg-zinc-800">
                <div>
                  <p className="font-medium">{c.symbol}</p>
                  <p className="text-sm text-zinc-500">{c.price}</p>
                </div>
                <span
                  className={`text-sm font-semibold ${
                    c.change.startsWith("+") ? "text-green-600" : "text-red-500"
                  }`}
                >
                  {c.change}
                </span>
              </div>
            ))}
          </div>

        </div>

      </div>
    </div>
  );
}
