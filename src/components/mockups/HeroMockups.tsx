"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Plus,
  Minus,
  ScanBarcode,
  Search,
  TrendingUp,
  Wallet,
} from "lucide-react";
import { PhoneFrame } from "./PhoneFrame";

export function HeroMockups() {
  return (
    <div className="relative mx-auto flex w-full max-w-[540px] items-center justify-center py-6 lg:py-0">
      {/* Subtle architectural backdrop circle */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#3867FF]/[0.06]"
        aria-hidden="true"
      />

      {/* Secondary Mobile Screen (Customer Khata & Sales) - positioned behind-right on desktop */}
      <motion.div
        initial={{ opacity: 0, x: 24, y: 12 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.55, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="hidden sm:block sm:translate-x-28 sm:translate-y-10 lg:translate-x-32"
      >
        <PhoneFrame className="max-w-[248px] opacity-95 shadow-[0_20px_50px_-15px_rgba(16,27,53,0.22)]">
          <div className="bg-white px-3.5 pt-2 pb-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[10px] font-medium text-[#697386]">
                  Khata &amp; Summary
                </p>
                <p className="font-display text-sm font-bold text-[#101B35]">
                  Kochi Mart
                </p>
              </div>
              <span className="rounded-full bg-[#20C9D7]/15 px-2 py-0.5 text-[10px] font-semibold text-[#0E7C86]">
                Active
              </span>
            </div>

            <div className="mt-3 rounded-xl bg-[#101B35] p-3 text-white">
              <p className="text-[10px] text-slate-300">Today&apos;s Sales</p>
              <p className="mt-0.5 font-display text-lg font-bold tabular-nums">
                ₹18,450
              </p>
              <div className="mt-2 flex items-center justify-between border-t border-white/10 pt-2 text-[10px] text-slate-300">
                <span>42 Bills</span>
                <span className="text-[#20C9D7]">UPI ₹11,200</span>
              </div>
            </div>

            <div className="mt-3">
              <div className="flex items-center justify-between text-[11px] font-semibold text-[#101B35]">
                <span>Customer Khata</span>
                <span className="text-[#3867FF]">View All</span>
              </div>
              <div className="mt-2 space-y-2">
                {[
                  { name: "Anandhu Stores", due: "₹2,450", tag: "Due" },
                  { name: "Lakshmi Medicals", due: "₹1,180", tag: "Due" },
                  { name: "Rajan Traders", due: "Settled", tag: "Paid" },
                ].map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center justify-between rounded-lg border border-slate-100 bg-[#F7F9FC] px-2.5 py-2"
                  >
                    <div className="flex items-center gap-2">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#3867FF]/10 text-[10px] font-bold text-[#3867FF]">
                        {item.name[0]}
                      </div>
                      <span className="text-[11px] font-medium text-[#172033]">
                        {item.name}
                      </span>
                    </div>
                    <span
                      className={`font-mono text-[11px] font-semibold tabular-nums ${
                        item.tag === "Paid" ? "text-emerald-600" : "text-amber-600"
                      }`}
                    >
                      {item.due}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </PhoneFrame>
      </motion.div>

      {/* Primary Smartphone Mockup (XPOS Billing Interface) */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 sm:-translate-x-20"
      >
        <PhoneFrame className="max-w-[290px]">
          {/* App Header */}
          <div className="bg-white px-3.5 pt-1 pb-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#3867FF] text-xs font-extrabold text-white">
                  X
                </div>
                <div>
                  <p className="font-display text-xs font-bold text-[#101B35]">
                    Quick Bill
                  </p>
                  <p className="font-mono text-[10px] text-[#697386]">#INV-1042</p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                POS Ready
              </span>
            </div>

            {/* Search + Barcode Scan */}
            <div className="mt-2.5 flex items-center gap-1.5">
              <div className="flex flex-1 items-center gap-1.5 rounded-xl border border-slate-200 bg-[#F7F9FC] px-2.5 py-1.5 text-[11px] text-[#697386]">
                <Search className="h-3.5 w-3.5 text-slate-400" />
                <span>Search item or SKU...</span>
              </div>
              <div
                className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#101B35] text-white"
                title="Scan Barcode"
              >
                <ScanBarcode className="h-4 w-4" />
              </div>
            </div>
          </div>

          {/* Cart Items */}
          <div className="space-y-2 bg-[#F7F9FC] px-3.5 py-2.5">
            {[
              { name: "Basmati Rice 5kg", qty: 1, price: "₹620" },
              { name: "Coconut Oil 1L", qty: 2, price: "₹460" },
              { name: "Amul Butter 500g", qty: 1, price: "₹160" },
            ].map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-white px-2.5 py-2 shadow-2xs"
              >
                <div>
                  <p className="text-[11px] font-semibold text-[#172033]">
                    {item.name}
                  </p>
                  <p className="font-mono text-[10px] text-[#697386]">
                    Qty {item.qty}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1 rounded-lg bg-[#F7F9FC] px-1.5 py-0.5 text-[#101B35]">
                    <Minus className="h-2.5 w-2.5" />
                    <span className="font-mono text-[10px] font-semibold">
                      {item.qty}
                    </span>
                    <Plus className="h-2.5 w-2.5 text-[#3867FF]" />
                  </div>
                  <span className="w-11 text-right font-mono text-[11px] font-bold tabular-nums text-[#101B35]">
                    {item.price}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Payment & Checkout */}
          <div className="border-t border-slate-200/80 bg-white px-3.5 pt-2.5 pb-2">
            <div className="flex items-center justify-between text-[11px] text-[#697386]">
              <span>Subtotal (incl. GST)</span>
              <span className="font-mono font-semibold text-[#172033] tabular-nums">
                ₹1,240.00
              </span>
            </div>

            <div className="mt-2 grid grid-cols-4 gap-1">
              {["Cash", "UPI", "Card", "Credit"].map((mode, idx) => (
                <div
                  key={mode}
                  className={`rounded-lg py-1 text-center text-[10px] font-semibold ${
                    idx === 1
                      ? "bg-[#3867FF]/10 text-[#3867FF] ring-1 ring-[#3867FF]/30"
                      : "bg-[#F7F9FC] text-[#697386]"
                  }`}
                >
                  {mode}
                </div>
              ))}
            </div>

            <div className="mt-2.5 flex items-center justify-between rounded-xl bg-[#3867FF] px-3 py-2.5 text-white shadow-sm">
              <span className="text-xs font-semibold">Create Bill</span>
              <span className="font-mono text-xs font-bold tabular-nums">
                ₹1,240 →
              </span>
            </div>
          </div>
        </PhoneFrame>
      </motion.div>

      {/* Floating UI Element 1: Successful Bill */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.25 }}
        className="absolute -left-2 top-10 z-20 hidden rounded-2xl border border-slate-200/90 bg-white px-3.5 py-2.5 shadow-[0_12px_32px_-8px_rgba(16,27,53,0.14)] sm:flex sm:items-center sm:gap-2.5"
      >
        <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
          <CheckCircle2 className="h-4 w-4" />
        </div>
        <div>
          <p className="text-xs font-bold text-[#101B35]">Bill #1042 Paid</p>
          <p className="font-mono text-[11px] text-[#697386] tabular-nums">
            ₹1,240 · UPI Received
          </p>
        </div>
      </motion.div>

      {/* Floating UI Element 2: Today's Sales */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.35 }}
        className="absolute right-0 top-6 z-20 hidden rounded-2xl border border-slate-200/90 bg-white px-3.5 py-2.5 shadow-[0_12px_32px_-8px_rgba(16,27,53,0.14)] sm:flex sm:items-center sm:gap-2.5"
      >
        <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#3867FF]/10 text-[#3867FF]">
          <TrendingUp className="h-4 w-4" />
        </div>
        <div>
          <p className="text-[11px] font-medium text-[#697386]">Today&apos;s Sales</p>
          <p className="font-display text-sm font-bold text-[#101B35] tabular-nums">
            ₹18,450
          </p>
        </div>
      </motion.div>

      {/* Floating UI Element 3: Stock Information */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.42 }}
        className="absolute bottom-6 left-2 z-20 hidden rounded-2xl border border-slate-200/90 bg-white px-3.5 py-2.5 shadow-[0_12px_32px_-8px_rgba(16,27,53,0.14)] sm:flex sm:items-center sm:gap-2.5"
      >
        <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#20C9D7]/15 text-[#0E7C86]">
          <Wallet className="h-4 w-4" />
        </div>
        <div>
          <p className="text-xs font-bold text-[#101B35]">Stock Updated</p>
          <p className="text-[11px] text-[#697386]">3 items low in stock</p>
        </div>
      </motion.div>
    </div>
  );
}
