import { transactions } from "../data/dashboardData";

export default function Transactions() {
  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-slate-700">
          Transactions
        </h3>

        <button className="text-xs text-slate-500">
          View More
        </button>
      </div>

      <div className="space-y-2">
        {transactions.map((transaction) => (
          <div
            key={`${transaction.name}-${transaction.date}`}
            className="flex items-center justify-between gap-3
              rounded-xl border border-slate-200 bg-white
              p-3 shadow-sm transition hover:shadow-md"
          >
            <div className="flex min-w-0 items-center gap-3">
              <img
                src={transaction.avatar}
                alt={transaction.name}
                className="h-10 w-10 rounded-full object-cover"
              />

              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-slate-700">
                  {transaction.name}
                </p>

                <p className="mt-1 text-[10px] text-slate-400">
                  {transaction.date}
                </p>
              </div>
            </div>

            <span
              className={`shrink-0 text-xs font-semibold
                ${
                  transaction.type === "income"
                    ? "text-emerald-600"
                    : "text-red-500"
                }`}
            >
              {transaction.amount}
            </span>
          </div>
        ))}
      </div>

      <button className="mt-3 w-full rounded-xl border
        border-slate-200 bg-white py-3 text-xs font-medium
        text-slate-600 transition hover:bg-slate-50">
        View More
      </button>
    </div>
  );
}