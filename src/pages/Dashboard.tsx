import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

// -------------------------------------------------------------
// Types
// -------------------------------------------------------------
interface Holding {
  symbol: string;
  buyPrice: number;
  qty: number;
}

interface BestPerformer {
  symbol: string;
  changePercent: number;
}

interface PortfolioSummary {
  invested: number;
  totalValue: number;
  profitLoss: number;
  bestPerformer: BestPerformer | null;
}

interface ChartPoint {
  day: string;
  value: number;
}

// -------------------------------------------------------------
// Add Holding Form (Typed)
// -------------------------------------------------------------
function AddHoldingForm({ onAdd }: { onAdd: (h: Holding) => void }) {
  const [symbol, setSymbol] = useState("");
  const [buyPrice, setBuyPrice] = useState("");
  const [qty, setQty] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();

    if (!symbol || !buyPrice || !qty) return;

    onAdd({
      symbol: symbol.toUpperCase(),
      buyPrice: Number(buyPrice),
      qty: Number(qty),
    });

    setSymbol("");
    setBuyPrice("");
    setQty("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="p-4 bg-white dark:bg-zinc-900  rounded-xl space-y-4 border border-zinc-700"
    >
      <h2 className="text-lg font-semibold mb-2">Add Holding</h2>

      <input
        placeholder="Symbol (INFY / BTC)"
        className="p-2 rounded dark:bg-zinc-800 w-full"
        value={symbol}
        onChange={(e) => setSymbol(e.target.value)}
      />

      <input
        placeholder="Buy Price"
        type="number"
        className="p-2 rounded dark:bg-zinc-800 w-full"
        value={buyPrice}
        onChange={(e) => setBuyPrice(e.target.value)}
      />

      <input
        placeholder="Quantity"
        type="number"
        className="p-2 rounded dark:bg-zinc-800 w-full"
        value={qty}
        onChange={(e) => setQty(e.target.value)}
      />

      <button className="bg-indigo-600 w-full py-2 rounded-lg text-white">
        Add Holding
      </button>
    </form>
  );
}

// -------------------------------------------------------------
// MAIN DASHBOARD (TypeScript)
// -------------------------------------------------------------
export default function Dashboard() {
  const [holdings, setHoldings] = useState<Holding[]>([]);
  const [portfolio, setPortfolio] = useState<PortfolioSummary>({
    invested: 0,
    totalValue: 0,
    profitLoss: 0,
    bestPerformer: null,
  });
  const [chartData, setChartData] = useState<ChartPoint[]>([]);

  // --------------------------------------------
  // Load holdings from localStorage
  // --------------------------------------------
  useEffect(() => {
    const saved = localStorage.getItem("holdings");
    if (saved) {
      setHoldings(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("holdings", JSON.stringify(holdings));
  }, [holdings]);

  // --------------------------------------------
  // Fetch Live Price - STOCK (Alpha Vantage) OR CRYPTO (CoinGecko)
  // --------------------------------------------
  async function fetchLivePrice(symbol: string): Promise<number | null> {
    debugger
    const cryptoList = ["BTC", "ETH", "SOL", "XRP", "DOGE"];

    // Crypto (CoinGecko)
    if (cryptoList.includes(symbol)) {
      const res = await fetch(
        `https://api.coingecko.com/api/v3/simple/price?ids=${symbol.toLowerCase()}&vs_currencies=inr`
      );
      const data = await res.json();
      const price = data?.[symbol.toLowerCase()]?.inr;
      return price || null;
    }

    // Stock (Alpha Vantage)
    const res = await fetch(
      `https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=${symbol}&apikey=${
        import.meta.env.VITE_ALPHA_VANTAGE_KEY
      }`
    );

    const json = await res.json();
    const price = json?.["Global Quote"]?.["05. price"];

    return price ? Number(price) : null;
  }

  // --------------------------------------------
  // Compute Portfolio
  // --------------------------------------------
  useEffect(() => {
    if(!holdings.length)return
    debugger
    async function calcPortfolio() {
      debugger
      let invested = 0;
      let current = 0;
      let best: BestPerformer | null = null;

      for (const h of holdings) {
        const livePrice = await fetchLivePrice(h.symbol);
        debugger
        if (!livePrice) continue;

        const inv = h.buyPrice * h.qty;
        const cur = livePrice * h.qty;
        const pct = ((livePrice - h.buyPrice) / h.buyPrice) * 100;

        invested += inv;
        current += cur;

        if (!best || pct > best.changePercent) {
          best = { symbol: h.symbol, changePercent: pct };
        }
      }
      debugger

      setPortfolio({
        invested,
        totalValue: current,
        profitLoss: current - invested,
        bestPerformer: best,
      });
    }

    if (holdings.length > 0) calcPortfolio();
  }, [holdings]);

  // --------------------------------------------
  // Build Portfolio Trend Chart (Blended)
  // --------------------------------------------
  useEffect(() => {
    if(!holdings.length) return
    debugger
    async function buildChart() {
      const combined: Record<string, number> = {};

      for (const h of holdings) {
        const url = `https://www.alphavantage.co/query?function=TIME_SERIES_DAILY&symbol=${h.symbol}&apikey=${import.meta.env.VITE_ALPHA_VANTAGE_KEY}`;
        debugger
        const res = await fetch(url);
        const json = await res.json();
        debugger
        const series = json["Time Series (Daily)"];
        debugger

        if (!series) continue;

        Object.entries(series)
          .slice(0, 7)
          .forEach(([date, val]) => {
            const close = Number((val as any)["4. close"]);
            combined[date] = (combined[date] || 0) + close * h.qty;
          });
      }

      const formatted: ChartPoint[] = Object.entries(combined)
        .slice(0, 7)
        .map(([date, value]) => ({
          day: new Date(date).toLocaleDateString("en-US", {
            weekday: "short",
          }),
          value,
        }))
        .reverse();
        debugger

      setChartData(formatted);
    }

    if (holdings.length > 0) buildChart();
  }, [holdings]);

  // --------------------------------------------
  // Add Holding
  // --------------------------------------------
  function addHolding(h: Holding) {
    setHoldings((prev) => [...prev, h]);
  }

  return (
    <div className="space-y-8 p-6">
      <h1 className="text-3xl font-semibold">User-Driven Finance Dashboard</h1>

      {/* Add Form */}
      <AddHoldingForm onAdd={addHolding} />

      {/* Portfolio Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
        {/* Total Value */}
        <div className="bg-white dark:bg-zinc-900 p-5 rounded-xl shadow">
          <p className="text-zinc-500 text-sm">Portfolio Value</p>
          <h2 className="text-2xl font-bold mt-2">
            ₹{portfolio.totalValue.toLocaleString()}
          </h2>
        </div>

        {/* Profit / Loss */}
        <div className="bg-white dark:bg-zinc-900 p-5 rounded-xl shadow">
          <p className="text-zinc-500 text-sm">Profit / Loss</p>
          <h2
            className={`text-2xl font-bold mt-2 ${
              portfolio.profitLoss >= 0 ? "text-green-600" : "text-red-600"
            }`}
          >
            ₹{portfolio.profitLoss.toFixed(2)}
          </h2>
        </div>

        {/* Invested */}
        <div className="bg-white dark:bg-zinc-900 p-5 rounded-xl shadow">
          <p className="text-zinc-500 text-sm">Total Invested</p>
          <h2 className="text-2xl font-bold mt-2">
            ₹{portfolio.invested.toLocaleString()}
          </h2>
        </div>

        {/* Best Performer */}
        <div className="bg-white dark:bg-zinc-900 p-5 rounded-xl shadow">
          <p className="text-zinc-500 text-sm">Best Performer</p>
          <h2 className="text-lg font-semibold mt-2">
            {portfolio.bestPerformer
              ? `${portfolio.bestPerformer.symbol} (${portfolio.bestPerformer.changePercent.toFixed(
                  2
                )}%)`
              : "—"}
          </h2>
        </div>
      </div>

      {/* Portfolio Trend Chart */}
      <div className="bg-white dark:bg-zinc-900 p-5 rounded-xl shadow mt-6">
        <h2 className="text-lg font-semibold mb-4">Portfolio Trend (7 Days)</h2>

        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <XAxis dataKey="day" stroke="#888" />
              <YAxis stroke="#888" />
              <Tooltip />
              <Line type="monotone" dataKey="value" stroke="#4f46e5" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
