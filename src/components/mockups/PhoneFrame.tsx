import React from "react";
import { Battery, Signal, Wifi, WifiOff } from "lucide-react";

interface PhoneFrameProps {
  children: React.ReactNode;
  className?: string;
  offline?: boolean;
  time?: string;
}

export function PhoneFrame({
  children,
  className = "",
  offline = false,
  time = "10:42",
}: PhoneFrameProps) {
  return (
    <div
      className={`relative mx-auto w-full max-w-[300px] rounded-[38px] bg-[#101B35] p-2.5 shadow-[0_24px_60px_-15px_rgba(16,27,53,0.28)] ring-1 ring-white/10 ${className}`}
    >
      {/* Side hardware buttons */}
      <div className="absolute -left-[3px] top-24 h-8 w-[3px] rounded-l bg-[#243254]" />
      <div className="absolute -left-[3px] top-36 h-12 w-[3px] rounded-l bg-[#243254]" />
      <div className="absolute -right-[3px] top-28 h-14 w-[3px] rounded-r bg-[#243254]" />

      {/* Inner Screen */}
      <div className="relative flex flex-col overflow-hidden rounded-[30px] bg-[#F7F9FC] text-[#172033]">
        {/* Status Bar */}
        <div className="flex items-center justify-between bg-white px-5 pt-3 pb-2">
          <span className="font-mono text-[11px] font-semibold text-[#101B35]">
            {time}
          </span>
          {/* Speaker / Camera Pill */}
          <div className="h-4 w-16 rounded-full bg-[#101B35]" />
          <div className="flex items-center gap-1.5 text-[#101B35]">
            {offline ? (
              <WifiOff className="h-3 w-3 text-amber-600" />
            ) : (
              <>
                <Signal className="h-3 w-3" />
                <Wifi className="h-3 w-3" />
              </>
            )}
            <Battery className="h-3.5 w-3.5" />
          </div>
        </div>

        {/* App Content */}
        <div className="flex-1">{children}</div>

        {/* Home Indicator */}
        <div className="flex justify-center bg-white py-2">
          <div className="h-1 w-24 rounded-full bg-slate-300" />
        </div>
      </div>
    </div>
  );
}
