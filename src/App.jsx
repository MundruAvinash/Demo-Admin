import { useState } from "react";
import { MapPin } from "lucide-react";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import StatCard from "./components/StatCard";
import SalesReport from "./components/SalesReport";
import SellerCharts from "./components/SellerCharts";
import Transactions from "./components/Transactions";
import RecentActivities from "./components/RecentActivities";

import { stats, bestSellers } from "./data/dashboardData";

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-100 lg:flex">
      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="min-w-0 flex-1">
        <Navbar onMenuClick={() => setSidebarOpen(true)} />

        <main className="p-4 sm:p-6 lg:p-8">
          {/* Dashboard heading */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-slate-800">
              Dashboard
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Welcome to your admin dashboard.
            </p>
          </div>

          {/* Statistics */}
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => (
              <StatCard
                key={stat.id ?? stat.title}
                stat={stat}
              />
            ))}
          </section>

          {/* Sales report and seller charts */}
          <section className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-2">
            <SalesReport />
            <SellerCharts />
          </section>

          {/* Official store and best sellers */}
          <section className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-2">
            <div className="rounded-xl bg-white p-5 shadow-sm">
              <h2 className="mb-4 text-lg font-semibold text-slate-800">
                Official Store
              </h2>

              <div className="flex h-64 items-center justify-center rounded-lg bg-slate-100">
                <div className="text-center">
                  <MapPin className="mx-auto mb-2 h-8 w-8 text-slate-400" />

                  <p className="text-sm text-slate-500">
                    Store location
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-xl bg-white p-5 shadow-sm">
              <h2 className="mb-4 text-lg font-semibold text-slate-800">
                Weekly Best Sellers
              </h2>

              <div className="space-y-4">
                {bestSellers.map((product) => (
                  <div
                    key={product.id ?? product.name}
                    className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4 last:border-0 last:pb-0"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-medium text-slate-700">
                        {product.name}
                      </p>

                      <p className="mt-1 text-sm text-slate-500">
                        {product.category}
                      </p>
                    </div>

                    <p className="shrink-0 font-semibold text-slate-800">
                      {product.sales}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Transactions and recent activities */}
          <section className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-2">
            <Transactions />
            <RecentActivities />
          </section>
        </main>
      </div>
    </div>
  );
}