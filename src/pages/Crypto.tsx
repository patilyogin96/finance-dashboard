import { useEffect, useState } from "react";
import { fetchTopCrypto } from "../api/crypto";
import {
  LineChart,
  Line,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

export default function Crypto() {
  const [list, setList] = useState<any[]>([]);

  useEffect(() => {
    loadCrypto();
  }, []);

  const loadCrypto = async () => {
    const data = await fetchTopCrypto();
    setList(data);
  };

  return (
    <div className="space-y-8">

      <h1 className="text-3xl font-semibold">Top Cryptocurrencies</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {list.map((c) => (
          <div
            key={c.id}
            className="bg-white dark:bg-zinc-900 p-5 rounded-xl shadow border border-zinc-200 dark:border-zinc-800"
          >

            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-3">
                <img
                  src={c.image}
                  alt={c.name}
                  className="w-10 h-10 rounded-full"
                />
                <div>
                  <p className="text-lg font-semibold">{c.name}</p>
                  <p className="text-zinc-500 text-sm uppercase">{c.symbol}</p>
                </div>
              </div>

              <div className="text-right">
                <p className="text-xl font-bold">₹{c.current_price.toLocaleString()}</p>

                <p
                  className={
                    c.price_change_percentage_24h >= 0
                      ? "text-green-600"
                      : "text-red-500"
                  }
                >
                  {c.price_change_percentage_24h.toFixed(2)}%
                </p>
              </div>
            </div>

            {/* Sparkline mini-chart */}
            <div className="h-20">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={c.sparkline_in_7d.price.map((p: number, i: number) => ({
                    x: i,
                    y: p,
                  }))}
                >
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="y"
                    stroke={c.price_change_percentage_24h >= 0 ? "#16a34a" : "#dc2626"}
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

          </div>
        ))}

      </div>
    </div>
  );
}
