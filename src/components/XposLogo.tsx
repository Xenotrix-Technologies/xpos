import React from "react";
import Image from "next/image";

interface XposLogoProps {
  variant?: "dark" | "light";
  showSubtitle?: boolean;
  className?: string;
}

export function XposLogo({
  variant = "dark",
  className = "",
}: XposLogoProps) {
  const colorFilter = variant === "dark" ? "invert" : "";

  return (
    <div className={`inline-flex items-center ${className}`}>
      <Image
        src="/logo.png"
        alt="XPOS – Xeno POS"
        width={64}
        height={64}
        priority
        className={`h-14 w-14 -my-2 shrink-0 object-contain ${colorFilter}`}
      />
    </div>
  );
}
