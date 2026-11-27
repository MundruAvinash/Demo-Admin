import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
} from "recharts";

const sellerData = [
  { name: "18–25", value: 35 },
  { name: "26–35", value: 40 },
  { name: "36+", value: 25 },
];

const COLORS = ["#94a3b8", "#d6a68f", "#c4b18b"];

function SellerChart({ doughnut = false }) {
  return (
    <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-slate-700">
          Weekly Top Seller
        </h3>

        <p className="text-xs text-slate-400">
          Sales by age group
        </p>
      </div>

      <div className="h-44 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={sellerData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={75}
              innerRadius={doughnut ? 48 : 0}
              paddingAngle={doughnut ? 4 : 2}
              stroke="#ffffff"
              strokeWidth={2}
            >
              {sellerData.map((entry, index) => (
                <Cell
                  key={entry.name}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>

            <Tooltip formatter={(value) => `${value}%`} />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 space-y-3">
        {sellerData.map((item, index) => (
          <div
            key={item.name}
            className="flex items-center justify-between gap-2 text-xs"
          >
            <div className="flex items-center gap-2 text-slate-500">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: COLORS[index % COLORS.length] }}
              />
              {item.name}
            </div>

            <span className="font-medium text-slate-700">
              {item.value}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function SellerCharts() {
  return (
    <div className="grid min-w-0 grid-cols-1 gap-6 md:grid-cols-2">
      <SellerChart />
      <SellerChart doughnut />
    </div>
  );
}