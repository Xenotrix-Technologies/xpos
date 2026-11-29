import React from "react";
import {
  AlertTriangle,
  ArrowUpRight,
  BarChart3,
  IndianRupee,
  Package,
  TrendingUp,
} from "lucide-react";

const WEEKLY_SALES = [
  { day: "Mon", value: 54, amount: "₹14.2k" },
  { day: "Tue", value: 68, amount: "₹17.8k" },
  { day: "Wed", value: 60, amount: "₹15.9k" },
  { day: "Thu", value: 82, amount: "₹21.4k" },
  { day: "Fri", value: 76, amount: "₹19.8k" },
  { day: "Sat", value: 96, amount: "₹25.6k" },
  { day: "Sun", value: 72, amount: "₹18.4k" },
];

export function InsightsDashboardMockup() {
  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-[0_24px_64px_-20px_rgba(16,27,53,0.16)]">
      {/* Top Window Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 bg-[#F7F9FC] px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#101B35] text-white">
            <BarChart3 className="h-4 w-4 text-[#20C9D7]" />
          </div>
          <div>
            <p className="font-display text-sm font-bold text-[#101B35]">
              XPOS Business Insights
            </p>
            <p className="text-[11px] text-[#697386]">
              Sales, stock, margin &amp; cash flow summary
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-[#697386]">
            This Week
          </span>
          <span className="rounded-lg bg-[#3867FF]/10 px-2.5 py-1 text-[11px] font-semibold text-[#3867FF]">
            All Counters
          </span>
        </div>
      </div>

      {/* Main Dashboard Grid */}
      <div className="grid gap-5 p-5 lg:grid-cols-12">
        {/* Left: KPIs + Sales Trend Chart */}
        <div className="space-y-5 lg:col-span-7">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-200/80 bg-[#F7F9FC] p-3.5">
              <div className="flex items-center justify-between text-xs text-[#697386]">
                <span>Weekly Sales</span>
                <TrendingUp className="h-3.5 w-3.5 text-[#3867FF]" />
              </div>
              <p className="mt-1 font-display text-xl font-bold text-[#101B35] tabular-nums">
                ₹1,33,100
              </p>
              <p className="mt-0.5 text-[11px] font-medium text-emerald-600">
                312 bills recorded
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-[#F7F9FC] p-3.5">
              <div className="flex items-center justify-between text-xs text-[#697386]">
                <span>Profit Margin</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#20C9D7]" />
              </div>
              <p className="mt-1 font-display text-xl font-bold text-[#101B35] tabular-nums">
                23.4%
              </p>
              <p className="mt-0.5 text-[11px] text-[#697386]">
                Est. ₹31,145 gross
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-[#F7F9FC] p-3.5">
              <div className="flex items-center justify-between text-xs text-[#697386]">
                <span>Net Cash Flow</span>
                <IndianRupee className="h-3.5 w-3.5 text-[#101B35]" />
              </div>
              <p className="mt-1 font-display text-xl font-bold text-[#101B35] tabular-nums">
                +₹86,900
              </p>
              <p className="mt-0.5 text-[11px] text-[#697386]">
                Inflow minus expenses
              </p>
            </div>
          </div>

          {/* Sales Trend Chart */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-display text-sm font-bold text-[#101B35]">
                  Sales Trend
                </p>
                <p className="text-xs text-[#697386]">
                  Daily billing totals across Cash, UPI &amp; Card
                </p>
              </div>
              <span className="rounded-full bg-[#3867FF]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#3867FF]">
                Mon – Sun
              </span>
            </div>

            <div className="mt-5 flex h-40 items-end justify-between gap-2.5 px-1">
              {WEEKLY_SALES.map((bar) => (
                <div
                  key={bar.day}
                  className="flex flex-1 flex-col items-center gap-1.5"
                >
                  <span className="font-mono text-[10px] font-medium text-[#697386] tabular-nums">
                    {bar.amount}
                  </span>
                  <div className="flex h-28 w-full items-end justify-center rounded-lg bg-[#F7F9FC] p-1">
                    <div
                      className={`w-full rounded-md transition-all ${
                        bar.day === "Sat" ? "bg-[#3867FF]" : "bg-[#101B35]/85"
                      }`}
                      style={{ height: `${bar.value}%` }}
                    />
                  </div>
                  <span className="text-[11px] font-semibold text-[#172033]">
                    {bar.day}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Best Sellers + Low Stock + Cash Flow */}
        <div className="space-y-4 lg:col-span-5">
          {/* Best-Selling Products */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-4">
            <div className="flex items-center justify-between">
              <p className="font-display text-sm font-bold text-[#101B35]">
                Best-Selling Products
              </p>
              <Package className="h-4 w-4 text-[#3867FF]" />
            </div>
            <div className="mt-3 space-y-2.5">
              {[
                { name: "Basmati Rice 5kg", units: "48 sold", rev: "₹29,760" },
                { name: "Coconut Oil 1L", units: "64 sold", rev: "₹14,720" },
                { name: "Filter Coffee 250g", units: "39 sold", rev: "₹7,410" },
              ].map((prod) => (
                <div
                  key={prod.name}
                  className="flex items-center justify-between rounded-xl bg-[#F7F9FC] px-3 py-2"
                >
                  <div>
                    <p className="text-xs font-semibold text-[#172033]">
                      {prod.name}
                    </p>
                    <p className="text-[11px] text-[#697386]">{prod.units}</p>
                  </div>
                  <span className="font-mono text-xs font-bold text-[#101B35] tabular-nums">
                    {prod.rev}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Low-Stock Alerts */}
          <div className="rounded-2xl border border-amber-200/90 bg-amber-50/70 p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-amber-600" />
                <p className="font-display text-sm font-bold text-[#101B35]">
                  Low-Stock Alerts
                </p>
              </div>
              <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800">
                3 Items
              </span>
            </div>
            <div className="mt-2.5 space-y-1.5 text-xs">
              <div className="flex items-center justify-between text-[#172033]">
                <span>LED Bulb 9W (Cool White)</span>
                <span className="font-mono font-semibold text-amber-700">
                  4 left
                </span>
              </div>
              <div className="flex items-center justify-between text-[#172033]">
                <span>Amul Butter 500g</span>
                <span className="font-mono font-semibold text-amber-700">
                  3 left
                </span>
              </div>
              <div className="flex items-center justify-between text-[#172033]">
                <span>Paracetamol 500mg Strip</span>
                <span className="font-mono font-semibold text-amber-700">
                  5 left
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
