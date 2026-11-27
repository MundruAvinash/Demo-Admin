import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

import { salesData } from "../data/dashboardData";
import { CalendarDays, ChevronDown } from "lucide-react";

export default function SalesReport() {
  return (
    <div className="rounded-xl border border-slate-200
      bg-white p-4 shadow-sm">

      <div className="mb-5 flex flex-wrap items-center
        justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-slate-700">
            Sales Report
          </h3>

          <p className="mt-1 text-xs text-slate-400">
            Monthly sales performance
          </p>
        </div>

        <button className="flex items-center gap-2 rounded-lg
          border border-slate-200 px-3 py-2 text-xs text-slate-600">
          <CalendarDays size={14} />
          10 Oct, 2025 - 10 Nov, 2025
        </button>
      </div>

      <div className="mb-5 flex items-center gap-5">
        <div>
          <p className="text-lg font-semibold text-slate-800">
            $24,100.21
          </p>
          <p className="text-[10px] text-slate-400">
            THIS MONTH
          </p>
        </div>

        <div className="h-10 w-px bg-slate-200" />

        <div>
          <p className="text-lg font-semibold text-slate-800">
            $21,023.01
          </p>
          <p className="text-[10px] text-slate-400">
            LAST MONTH
          </p>
        </div>

        <button className="ml-auto flex items-center gap-2
          rounded-lg border border-slate-200 px-3 py-2
          text-xs text-slate-600">
          Filter by Category
          <ChevronDown size={13} />
        </button>
      </div>

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={salesData}
            margin={{ top: 10, right: 5, left: 0, bottom: 0 }}
          >
            <CartesianGrid
              stroke="#e2e8f0"
              strokeDasharray="3 3"
              vertical={false}
            />

            <XAxis
              dataKey="month"
              tick={{ fontSize: 10, fill: "#94a3b8" }}
              axisLine={false}
              tickLine={false}
            />

            <YAxis
              domain={[0, 1200]}
              tick={{ fontSize: 10, fill: "#94a3b8" }}
              axisLine={false}
              tickLine={false}
              width={35}
            />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="thisMonth"
              name="This Month"
              stroke="#64748b"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4 }}
            />

            <Line
              type="monotone"
              dataKey="lastMonth"
              name="Last Month"
              stroke="#cbd5e1"
              strokeWidth={2}
              strokeDasharray="4 3"
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}