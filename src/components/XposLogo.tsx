import React from "react";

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
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="36" height="36" rx="10" fill="#101B35" />
        <rect
          x="1"
          y="1"
          width="34"
          height="34"
          rx="9"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="1"
        />
        <path
          d="M11 11L18 18M18 18L25 11M18 18L11 25M18 18L25 25"
          stroke="#3867FF"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="25" cy="11" r="2.5" fill="#20C9D7" />
        <circle cx="11" cy="25" r="2.2" fill="#FFFFFF" />
      </svg>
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
