import React from "react";
import {
  ArrowDownLeft,
  ArrowUpRight,
  Barcode,
  IndianRupee,
  Layers,
  Package,
  Printer,
  QrCode,
  Receipt,
  Search,
  Share2,
  SlidersHorizontal,
} from "lucide-react";
import { PhoneFrame } from "./PhoneFrame";

export function BillingFeatureMockup() {
  return (
    <PhoneFrame className="max-w-[295px]">
      <div className="bg-white px-3.5 pt-1 pb-2.5">
        <div className="flex items-center justify-between">
          <p className="font-display text-xs font-bold text-[#101B35]">
            New Bill · Counter 1
          </p>
          <span className="rounded-md bg-[#3867FF]/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#3867FF]">
            GST Enabled
          </span>
        </div>

        {/* Search + Camera Scanner */}
        <div className="mt-2.5 flex items-center gap-1.5">
          <div className="flex flex-1 items-center gap-1.5 rounded-xl border border-slate-200 bg-[#F7F9FC] px-2.5 py-1.5 text-[11px] text-[#697386]">
            <Search className="h-3.5 w-3.5 text-slate-400" />
            <span>Search product...</span>
          </div>
          <div className="flex items-center gap-1 rounded-xl bg-[#3867FF] px-2.5 py-1.5 text-[10px] font-semibold text-white">
            <Barcode className="h-3.5 w-3.5" />
            <span>Scan</span>
          </div>
        </div>
      </div>

      <div className="space-y-1.5 bg-[#F7F9FC] px-3.5 py-2.5">
        {[
          { name: "Matta Rice 10kg", meta: "1 × ₹540 · GST 5%", total: "₹540" },
          { name: "Sunflower Oil 1L", meta: "2 × ₹145 · GST 5%", total: "₹290" },
          { name: "Filter Coffee 250g", meta: "1 × ₹190 · GST 5%", total: "₹190" },
        ].map((row) => (
          <div
            key={row.name}
            className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-white px-2.5 py-2"
          >
            <div>
              <p className="text-[11px] font-semibold text-[#172033]">
                {row.name}
              </p>
              <p className="font-mono text-[10px] text-[#697386]">{row.meta}</p>
            </div>
            <span className="font-mono text-[11px] font-bold text-[#101B35] tabular-nums">
              {row.total}
            </span>
          </div>
        ))}
      </div>

      <div className="border-t border-slate-200/80 bg-white px-3.5 pt-2.5 pb-2">
        <div className="grid grid-cols-4 gap-1">
          {["Cash", "UPI", "Card", "Credit"].map((m, i) => (
            <div
              key={m}
              className={`rounded-lg py-1 text-center text-[10px] font-semibold ${
                i === 1
                  ? "bg-[#3867FF] text-white"
                  : "bg-[#F7F9FC] text-[#697386]"
              }`}
            >
              {m}
            </div>
          ))}
        </div>

        <div className="mt-2.5 flex items-center justify-between rounded-xl bg-[#101B35] px-3 py-2 text-white">
          <span className="text-[11px] font-medium text-slate-300">Total</span>
          <span className="font-mono text-sm font-bold tabular-nums">
            ₹1,020.00
          </span>
        </div>

        <div className="mt-2 grid grid-cols-3 gap-1.5 text-[10px] font-semibold text-[#101B35]">
          <div className="flex items-center justify-center gap-1 rounded-lg border border-slate-200 py-1.5">
            <Printer className="h-3 w-3 text-[#3867FF]" />
            <span>Print</span>
          </div>
          <div className="flex items-center justify-center gap-1 rounded-lg border border-slate-200 py-1.5">
            <Share2 className="h-3 w-3 text-[#3867FF]" />
            <span>PDF</span>
          </div>
          <div className="flex items-center justify-center gap-1 rounded-lg border border-slate-200 py-1.5">
            <QrCode className="h-3 w-3 text-[#3867FF]" />
            <span>QR Bill</span>
          </div>
        </div>
      </div>
    </PhoneFrame>
  );
}

export function StockFeatureMockup() {
  return (
    <PhoneFrame className="max-w-[295px]">
      <div className="bg-white px-3.5 pt-1 pb-2.5">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-display text-xs font-bold text-[#101B35]">
              Products &amp; Stock
            </p>
            <p className="text-[10px] text-[#697386]">
              248 active items · GST configured
            </p>
          </div>
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#F7F9FC] text-[#101B35]">
            <SlidersHorizontal className="h-3.5 w-3.5" />
          </div>
        </div>

        <div className="mt-2 flex gap-1.5">
          {["All", "Products", "Services", "Low Stock"].map((tab, idx) => (
            <span
              key={tab}
              className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                idx === 0
                  ? "bg-[#101B35] text-white"
                  : "bg-[#F7F9FC] text-[#697386]"
              }`}
            >
              {tab}
            </span>
          ))}
        </div>
      </div>

      <div className="space-y-2 bg-[#F7F9FC] px-3.5 py-2.5">
        {[
          {
            name: "Cotton Kurta",
            variant: "Size M · Navy Blue",
            stock: "34 in stock",
            price: "₹890",
            gst: "GST 5%",
            low: false,
          },
          {
            name: "Haircut & Styling",
            variant: "Service · 30 mins",
            stock: "Service",
            price: "₹250",
            gst: "GST 18%",
            low: false,
          },
          {
            name: "LED Bulb 9W",
            variant: "Cool White · Pack of 1",
            stock: "4 left",
            price: "₹110",
            gst: "GST 18%",
            low: true,
          },
          {
            name: "Masala Tea 500g",
            variant: "Variant: 500g Pouch",
            stock: "22 in stock",
            price: "₹240",
            gst: "GST 5%",
            low: false,
          },
        ].map((item) => (
          <div
            key={item.name}
            className="rounded-xl border border-slate-200/80 bg-white p-2.5"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-start gap-2">
                <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#3867FF]/10 text-[#3867FF]">
                  {item.stock === "Service" ? (
                    <Layers className="h-3.5 w-3.5" />
                  ) : (
                    <Package className="h-3.5 w-3.5" />
                  )}
                </div>
                <div>
                  <p className="text-[11px] font-semibold text-[#172033]">
                    {item.name}
                  </p>
                  <p className="text-[10px] text-[#697386]">{item.variant}</p>
                </div>
              </div>
              <span className="font-mono text-[11px] font-bold text-[#101B35] tabular-nums">
                {item.price}
              </span>
            </div>
            <div className="mt-2 flex items-center justify-between border-t border-slate-100 pt-1.5">
              <span
                className={`rounded-full px-2 py-0.5 text-[9px] font-semibold ${
                  item.low
                    ? "bg-amber-50 text-amber-700"
                    : "bg-emerald-50 text-emerald-700"
                }`}
              >
                {item.stock}
              </span>
              <span className="font-mono text-[9px] font-medium text-[#697386]">
                {item.gst}
              </span>
            </div>
          </div>
        ))}
      </div>
    </PhoneFrame>
  );
}

export function KhataFeatureMockup() {
  return (
    <PhoneFrame className="max-w-[295px]">
      <div className="bg-[#101B35] px-4 pt-2 pb-4 text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#3867FF] font-display text-xs font-bold">
              SG
            </div>
            <div>
              <p className="font-display text-xs font-bold">
                Suresh General Store
              </p>
              <p className="font-mono text-[10px] text-slate-300">
                +91 98470 •••••
              </p>
            </div>
          </div>
          <span className="rounded-full bg-amber-500/20 px-2 py-0.5 text-[9px] font-semibold text-amber-300">
            Credit Active
          </span>
        </div>

        <div className="mt-3 rounded-xl bg-white/10 p-2.5">
          <p className="text-[10px] text-slate-300">Pending Balance</p>
          <div className="mt-0.5 flex items-baseline justify-between">
            <p className="font-display text-lg font-bold text-white tabular-nums">
              ₹4,850.00
            </p>
            <span className="text-[10px] text-[#20C9D7]">Due</span>
          </div>
        </div>

        <div className="mt-2.5 grid grid-cols-2 gap-2">
          <div className="rounded-lg bg-[#3867FF] py-1.5 text-center text-[10px] font-semibold text-white">
            Record Payment
          </div>
          <div className="rounded-lg bg-white/10 py-1.5 text-center text-[10px] font-semibold text-white">
            Add Credit
          </div>
        </div>
      </div>

      <div className="bg-[#F7F9FC] px-3.5 py-2.5">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-[#697386]">
          Transaction History
        </p>
        <div className="mt-2 space-y-1.5">
          {[
            {
              title: "Partial Payment (UPI)",
              date: "Today, 11:20 AM",
              amount: "- ₹2,000",
              type: "payment",
            },
            {
              title: "Credit Bill #1039",
              date: "Yesterday, 06:40 PM",
              amount: "+ ₹3,450",
              type: "credit",
            },
            {
              title: "Credit Bill #1018",
              date: "24 Nov, 04:15 PM",
              amount: "+ ₹3,400",
              type: "credit",
            },
          ].map((tx) => (
            <div
              key={tx.title}
              className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-white px-2.5 py-2"
            >
              <div className="flex items-center gap-2">
                <div
                  className={`flex h-6 w-6 items-center justify-center rounded-full ${
                    tx.type === "payment"
                      ? "bg-emerald-50 text-emerald-600"
                      : "bg-amber-50 text-amber-600"
                  }`}
                >
                  {tx.type === "payment" ? (
                    <ArrowDownLeft className="h-3.5 w-3.5" />
                  ) : (
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  )}
                </div>
                <div>
                  <p className="text-[11px] font-semibold text-[#172033]">
                    {tx.title}
                  </p>
                  <p className="text-[9px] text-[#697386]">{tx.date}</p>
                </div>
              </div>
              <span
                className={`font-mono text-[11px] font-bold tabular-nums ${
                  tx.type === "payment" ? "text-emerald-600" : "text-amber-600"
                }`}
              >
                {tx.amount}
              </span>
            </div>
          ))}
        </div>
      </div>
    </PhoneFrame>
  );
}

export function ExpenseFeatureMockup() {
  return (
    <PhoneFrame className="max-w-[295px]">
      <div className="bg-white px-3.5 pt-1 pb-3">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-display text-xs font-bold text-[#101B35]">
              Expenses &amp; Profit
            </p>
            <p className="text-[10px] text-[#697386]">November Overview</p>
          </div>
          <span className="rounded-lg bg-[#20C9D7]/15 px-2 py-0.5 text-[10px] font-semibold text-[#0E7C86]">
            + Add Expense
          </span>
        </div>

        {/* Summary Cards */}
        <div className="mt-2.5 grid grid-cols-2 gap-2">
          <div className="rounded-xl border border-slate-200/80 bg-[#F7F9FC] p-2.5">
            <p className="text-[10px] text-[#697386]">Revenue</p>
            <p className="mt-0.5 font-display text-sm font-bold text-[#101B35] tabular-nums">
              ₹2,48,600
            </p>
          </div>
          <div className="rounded-xl border border-slate-200/80 bg-[#F7F9FC] p-2.5">
            <p className="text-[10px] text-[#697386]">Expenses</p>
            <p className="mt-0.5 font-display text-sm font-bold text-rose-600 tabular-nums">
              ₹46,200
            </p>
          </div>
        </div>

        {/* Margin Bar */}
        <div className="mt-2.5 rounded-xl bg-[#101B35] p-2.5 text-white">
          <div className="flex items-center justify-between text-[10px]">
            <span className="text-slate-300">Estimated Gross Margin</span>
            <span className="font-mono font-bold text-[#20C9D7]">24.8%</span>
          </div>
          <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/15">
            <div className="h-full w-3/4 rounded-full bg-[#20C9D7]" />
          </div>
        </div>
      </div>

      {/* Expense Breakdown */}
      <div className="space-y-1.5 bg-[#F7F9FC] px-3.5 py-2.5">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-[#697386]">
          Expense Breakdown
        </p>
        {[
          { cat: "Stock Purchase", amount: "₹28,500", pct: "62%" },
          { cat: "Shop Rent", amount: "₹12,000", pct: "26%" },
          { cat: "Electricity & Utilities", amount: "₹3,400", pct: "7%" },
          { cat: "Packaging & Misc", amount: "₹2,300", pct: "5%" },
        ].map((item) => (
          <div
            key={item.cat}
            className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-white px-2.5 py-2"
          >
            <div className="flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#3867FF]/10 text-[#3867FF]">
                {item.cat === "Stock Purchase" ? (
                  <Receipt className="h-3 w-3" />
                ) : (
                  <IndianRupee className="h-3 w-3" />
                )}
              </div>
              <div>
                <p className="text-[11px] font-semibold text-[#172033]">
                  {item.cat}
                </p>
                <p className="text-[9px] text-[#697386]">{item.pct} of total</p>
              </div>
            </div>
            <span className="font-mono text-[11px] font-bold text-[#101B35] tabular-nums">
              {item.amount}
            </span>
          </div>
        ))}
      </div>
    </PhoneFrame>
  );
}
