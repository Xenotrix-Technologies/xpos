import React from "react";
import Image from "next/image";

interface XposLogoProps {
  variant?: "dark" | "light";
  size?: "header" | "footer";
  showSubtitle?: boolean;
  className?: string;
}

export function XposLogo({
  variant = "dark",
  size = "header",
  className = "",
}: XposLogoProps) {
  const colorFilter = variant === "dark" ? "invert" : "";
  const containerSize = size === "footer" ? "h-12" : "h-11";
  const imageSize = size === "footer" ? "h-32 w-32" : "h-28 w-28";
  const px = size === "footer" ? 128 : 112;

  return (
    <div
      className={`inline-flex items-center overflow-hidden ${containerSize} ${className}`}
    >
      <Image
        src="/logo.png"
        alt="XPOS – Xeno POS"
        width={px}
        height={px}
        priority
        className={`${imageSize} shrink-0 object-contain ${colorFilter}`}
      />
    </div>
  );
}
