import React from "react";
import Image from "next/image";

interface XposLogoProps {
  variant?: "dark" | "light";
  showSubtitle?: boolean;
  className?: string;
}

export function XposLogo({
  variant = "dark",
  showSubtitle = false,
  className = "",
}: XposLogoProps) {
  const titleColor = variant === "light" ? "text-white" : "text-[#101B35]";
  const subColor = variant === "light" ? "text-slate-300" : "text-[#697386]";

  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <Image
        src="/logo.png"
        alt="XPOS logo"
        width={36}
        height={36}
        className="h-9 w-9 shrink-0 rounded-[10px] object-cover ring-1 ring-white/15"
      />
      <div className="flex flex-col leading-none">
        <span className={`font-display text-lg font-extrabold tracking-tight ${titleColor}`}>
          XPOS
        </span>
        {showSubtitle && (
          <span className={`text-[10px] font-medium tracking-wider uppercase ${subColor}`}>
            Xeno POS
          </span>
        )}
      </div>
    </div>
  );
}
