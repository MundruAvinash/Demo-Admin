import {
  ShoppingCart,
  ShoppingBag,
  Package,
  Users,
} from "lucide-react";

const icons = {
  sales: ShoppingCart,
  orders: ShoppingBag,
  products: Package,
  visitors: Users,
};

const colors = {
  blue: "bg-blue-100 text-blue-700",
  orange: "bg-orange-100 text-orange-700",
  pink: "bg-pink-100 text-pink-700",
  green: "bg-emerald-100 text-emerald-700",
};

export default function StatCard({ stat }) {
  if (!stat) return null;

  const Icon = icons[stat.icon] ?? Package;
  const colorClass = colors[stat.color] ?? colors.blue;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md">
      <div className="flex items-start justify-between">
        <div className={`rounded-lg p-2 ${colorClass}`}>
          <Icon size={18} />
        </div>

        <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
          {stat.change}
        </span>
      </div>

      <h3 className="mt-5 text-xl font-semibold text-slate-800">
        {stat.value}
      </h3>

      <p className="mt-1 text-sm font-medium text-slate-400">
        {stat.title}
      </p>
    </div>
  );
}