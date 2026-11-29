import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "XPOS – Smart POS Billing & Business Management App",
  description:
    "Manage your shop with XPOS – Xeno POS. Create bills, track stock, manage customer Khata, record expenses and monitor business performance, even offline.",
  keywords: [
    "POS billing app India",
    "Mobile billing software",
    "Shop management app",
    "Retail POS software",
    "Khata management app",
    "Inventory management app",
    "Offline billing app",
    "Small business management software",
    "XPOS",
    "Xeno POS",
    "Kerala POS app",
  ],
  openGraph: {
    title: "XPOS – Smart POS Billing & Business Management App",
    description:
      "Fast, simple POS billing, Khata, and business management for your shop. Manage sales, stock, customers, and expenses — even offline.",
    type: "website",
    locale: "en_IN",
    siteName: "XPOS – Xeno POS",
    images: ["/logo.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "XPOS – Smart POS Billing & Business Management App",
    description:
      "Manage your shop with XPOS – Xeno POS. Create bills, track stock, manage customer Khata, record expenses and monitor business performance, even offline.",
    images: ["/logo.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${inter.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-[#F7F9FC] font-sans text-[#172033] antialiased selection:bg-[#3867FF]/15 selection:text-[#101B35]">
        {children}
      </body>
    </html>
  );
}
