import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { ScrollArea } from "../components/ui/scroll-area";
import AddStock from "../components/forms/AddStock";
import type { BestPerformer, ChartPoint, Holding, PortfolioSummary } from "../lib/types/dashboard.types";
import EmptyState from "../components/EmptyStates/EmptyState";


// -------------------------------------------------------------
// MAIN DASHBOARD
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
  const [viewMode, setViewMode] = useState<"graph" | "list">("list");

  const [symbol, setSymbol] = useState("");
  const [buyPrice, setBuyPrice] = useState("");
  const [qty, setQty] = useState("");

  // Load holdings
  useEffect(() => {
    const saved = localStorage.getItem("holdings");
    if (saved) setHoldings(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("holdings", JSON.stringify(holdings));
  }, [holdings]);


  // -------------------------------------------------------------
  // Fetch Live Prices
  // -------------------------------------------------------------
  async function fetchLivePrice(symbol: string): Promise<number | null> {
    const crypto = ["BTC", "ETH", "SOL", "XRP", "DOGE"];

    if (crypto.includes(symbol)) {
      const res = await fetch(
        `https://api.coingecko.com/api/v3/simple/price?ids=${symbol.toLowerCase()}&vs_currencies=inr`
      );
      const data = await res.json();
      return data?.[symbol.toLowerCase()]?.inr || null;
    }

    const res = await fetch(
      `https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=${symbol}&apikey=${import.meta.env.VITE_ALPHA_VANTAGE_KEY
      }`
    );
    const json = await res.json();
    return json?.["Global Quote"]?.["05. price"]
      ? Number(json["Global Quote"]["05. price"])
      : null;
  }


  // -------------------------------------------------------------
  // Compute Portfolio Summary
  // -------------------------------------------------------------
  useEffect(() => {
    if (!holdings.length) return;

    async function calc() {
      let invested = 0;
      let current = 0;
      let best: BestPerformer | null = null;

      for (const h of holdings) {
        const live = await fetchLivePrice(h.symbol);
        if (!live) continue;

        const inv = h.buyPrice * h.qty;
        const cur = live * h.qty;
        const pct = ((live - h.buyPrice) / h.buyPrice) * 100;

        invested += inv;
        current += cur;

        if (!best || pct > best.changePercent)
          best = { symbol: h.symbol, changePercent: pct };
      }
      setPortfolio({
        invested,
        totalValue: current,
        profitLoss: current - invested,
        bestPerformer: best,
      });
    }

    calc();
  }, [holdings]);


  // -------------------------------------------------------------
  // Build Chart
  // -------------------------------------------------------------
  useEffect(() => {
    if (!holdings.length) return;

    async function build() {
      const combined: Record<string, number> = {};

      for (const h of holdings) {
        const url = `https://www.alphavantage.co/query?function=TIME_SERIES_DAILY&symbol=${h.symbol}&apikey=${import.meta.env.VITE_ALPHA_VANTAGE_KEY}`;
        const res = await fetch(url);
        const json = await res.json();
        const series = json["Time Series (Daily)"];
        if (!series) continue;


        Object.entries(series)
          .slice(0, 7)
          .forEach(([date, val]) => {
            const close = Number((val as any)["4. close"]);
            combined[date] = (combined[date] || 0) + close * h.qty;
          });
      }

      const formatted = Object.entries(combined)
        .slice(0, 7)
        .map(([date, value]) => ({
          day: new Date(date).toLocaleDateString("en-US", {
            weekday: "short",
          }),
          value,
        }))
        .reverse();

      setChartData(formatted);
    }

    build();
  }, [holdings]);


  console.log("ChartData-->", chartData,"portfolio->", portfolio);
  


  // -------------------------------------------------------------
  // Add Holding
  // -------------------------------------------------------------
  function handleAdd() {
    if (!symbol || !buyPrice || !qty) return;

    const newHolding: Holding = {
      symbol: symbol.toUpperCase(),
      buyPrice: Number(buyPrice),
      qty: Number(qty),
    };

    setHoldings((prev) => [...prev, newHolding]);

    setSymbol("");
    setBuyPrice("");
    setQty("");
  }


  // -------------------------------------------------------------
  // RENDER
  // -------------------------------------------------------------
  return (
    <div className="p-6 space-y-6 w-full">

      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold">Finance Dashboard</h1>

        {/* Add Stock Drawer */}

        <AddStock handleAdd={handleAdd} setBuyPrice={setBuyPrice} setQty={setQty} setSymbol={setSymbol} qty={qty} symbol={symbol} buyPrice={buyPrice} />
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

        <Card>
          <CardHeader>
            <CardTitle>Portfolio Value</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xl font-semibold">
              ₹{portfolio.totalValue.toLocaleString()}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Profit / Loss</CardTitle>
          </CardHeader>
          <CardContent>
            <p
              className={`text-xl font-semibold ${portfolio.profitLoss >= 0 ? "text-green-600" : "text-red-600"
                }`}
            >
              ₹{portfolio.profitLoss.toFixed(2)}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Total Invested</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xl font-semibold">
              ₹{portfolio.invested.toLocaleString()}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Best Performer</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg font-medium">
              {portfolio.bestPerformer
                ? `${portfolio.bestPerformer.symbol} (${portfolio.bestPerformer.changePercent.toFixed(
                  2
                )}%)`
                : "—"}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Toggle Buttons */}
      <div className="flex gap-3">

        <Button
          variant={viewMode === "list" ? "default" : "outline"}
          onClick={() => setViewMode("list")}
        >
          List
        </Button>
        <Button
          variant={viewMode === "graph" ? "default" : "outline"}
          onClick={() => setViewMode("graph")}
        >
          Graph
        </Button>

      </div>

      {/* Main Content Box */}
      <div className="rounded-xl border p-4 h-[420px] bg-muted/20">
        {viewMode === "graph" && (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <XAxis dataKey="day" stroke="#666" />
              <YAxis stroke="#666" />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#2563eb"
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        )}

        {viewMode === "list" && (
          <ScrollArea className="h-full">

            {
              holdings.length === 0 && (
                <EmptyState
                  message="No Holdings Added"
                  description="Add your first stock or crypto to get started."
                />)
            }
            <div className="space-y-3 pr-4">
              {holdings.length > 0 && holdings.map((h, i) => (
                <Card key={i} className="border">
                  <CardContent className="flex justify-between py-4">
                    <p className="font-medium">{h.symbol}</p>
                    <p>{h.qty} qty</p>
                    <p>₹{h.buyPrice}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </ScrollArea>
        )}
      </div>
    </div>
  );
}
