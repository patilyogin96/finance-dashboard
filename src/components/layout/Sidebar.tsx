import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  LineChart,
  Coins,
  Wallet,
  Settings,
} from "lucide-react";

const menuItems = [
  { label: "Dashboard", icon: <LayoutDashboard size={20} />, path: "/" },
  { label: "Stocks", icon: <LineChart size={20} />, path: "/stocks" },
  { label: "Crypto", icon: <Coins size={20} />, path: "/crypto" },
  { label: "Expenses", icon: <Wallet size={20} />, path: "/expenses" },
  { label: "Settings", icon: <Settings size={20} />, path: "/settings" },
];

export default function Sidebar() {
  return (
    <div className="w-60 min-h-screen bg-gray-900 text-white p-5">

      {/* Logo */}
      <h1 className="text-2xl font-bold mb-8">FinanceDash</h1>

      {/* Menu */}
      <ul className="space-y-4">
        {menuItems.map((item) => (
          <li key={item.path}>
            <NavLink
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 p-2 rounded-lg transition-all ${
                  isActive ? "bg-gray-700" : "hover:bg-gray-800"
                }`
              }
            >
              {item.icon}
              <span>{item.label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
