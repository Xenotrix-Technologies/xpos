import React from "react";
import { Check, CloudOff, WifiOff } from "lucide-react";
import { PhoneFrame } from "./PhoneFrame";

export function OfflinePhoneMockup() {
  return (
    <PhoneFrame offline time="02:15" className="max-w-[295px]">
      <div className="bg-white px-3.5 pt-1 pb-2.5">
        {/* Offline Status Banner */}
        <div className="flex items-center justify-between rounded-xl border border-amber-200 bg-amber-50 px-2.5 py-2">
          <div className="flex items-center gap-2">
            <WifiOff className="h-3.5 w-3.5 text-amber-700" />
            <div>
              <p className="text-[11px] font-bold text-amber-900">
                Offline Mode Active
              </p>
              <p className="text-[10px] text-amber-700">
                Billing works without internet
              </p>
            </div>
          </div>
          <span className="rounded-md bg-amber-100 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-amber-800">
            LOCAL
          </span>
        </div>

        {/* Active Bill */}
        <div className="mt-3 flex items-center justify-between">
          <div>
            <p className="font-display text-xs font-bold text-[#101B35]">
              Counter Bill #OFF-089
            </p>
            <p className="text-[10px] text-[#697386]">Walk-in Customer</p>
          </div>
          <span className="rounded-full bg-[#3867FF]/10 px-2 py-0.5 text-[10px] font-semibold text-[#3867FF]">
            Cash
          </span>
        </div>
      </div>

      {/* Items */}
      <div className="space-y-1.5 bg-[#F7F9FC] px-3.5 py-2.5">
        {[
          { name: "Paracetamol 500mg Strip", qty: "2x", price: "₹60" },
          { name: "Hand Sanitizer 200ml", qty: "1x", price: "₹120" },
          { name: "Cotton Roll 100g", qty: "2x", price: "₹140" },
        ].map((item) => (
          <div
            key={item.name}
            className="flex items-center justify-between rounded-lg border border-slate-200/80 bg-white px-2.5 py-2"
          >
            <div>
              <p className="text-[11px] font-semibold text-[#172033]">
                {item.name}
              </p>
              <p className="font-mono text-[10px] text-[#697386]">{item.qty}</p>
            </div>
            <span className="font-mono text-[11px] font-bold text-[#101B35] tabular-nums">
              {item.price}
            </span>
          </div>
        ))}
      </div>

      {/* Saved Locally Confirmation */}
      <div className="border-t border-slate-200/80 bg-white px-3.5 pt-2.5 pb-2">
        <div className="flex items-center justify-between text-xs font-bold text-[#101B35]">
          <span>Total Payable</span>
          <span className="font-mono tabular-nums">₹320.00</span>
        </div>

        <div className="mt-2.5 flex items-center justify-center gap-1.5 rounded-xl bg-[#101B35] py-2.5 text-xs font-semibold text-white">
          <Check className="h-3.5 w-3.5 text-[#20C9D7]" />
          <span>Save &amp; Print Bill</span>
        </div>

        <div className="mt-2 flex items-center justify-center gap-1.5 text-[10px] text-[#697386]">
          <CloudOff className="h-3 w-3 text-slate-400" />
          <span>14 offline bills stored safely on device</span>
        </div>
      </div>
    </PhoneFrame>
  );
}
