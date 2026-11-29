"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  BarChart3,
  BookOpenCheck,
  Check,
  Download,
  PackageCheck,
  Pill,
  Scissors,
  Shirt,
  ShoppingBasket,
  Store,
  WifiOff,
  Wrench,
  Zap,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ActionModal, type ModalType } from "@/components/ActionModal";
import { Reveal } from "@/components/MotionPrimitives";
import { HeroMockups } from "@/components/mockups/HeroMockups";
import {
  BillingFeatureMockup,
  ExpenseFeatureMockup,
  KhataFeatureMockup,
  StockFeatureMockup,
} from "@/components/mockups/FeatureMockups";
import { InsightsDashboardMockup } from "@/components/mockups/InsightsDashboardMockup";
import { OfflinePhoneMockup } from "@/components/mockups/OfflinePhoneMockup";

const KEY_BENEFITS = [
  {
    icon: Zap,
    title: "Fast Billing",
    description:
      "Create customer bills in seconds with barcode scanning, quick search, and multiple payment modes.",
  },
  {
    icon: WifiOff,
    title: "Offline Support",
    description:
      "Keep billing and managing everyday shop operations smoothly even without an active internet connection.",
  },
  {
    icon: BookOpenCheck,
    title: "Easy Khata Management",
    description:
      "Track customer credit sales, partial payments, and pending balances without paper notebooks.",
  },
  {
    icon: PackageCheck,
    title: "Smart Stock Tracking",
    description:
      "Organize products, variants, pricing, and GST while staying informed on available stock.",
  },
];

const FEATURE_BLOCKS = [
  {
    id: "feature-billing",
    badge: "POS Billing",
    title: "Fast & Easy Billing",
    description:
      "Create bills in seconds with a simple POS screen designed for everyday shop use.",
    bullets: [
      "Barcode scanning using phone camera.",
      "Quick product search.",
      "Cash, UPI, Card and Credit payments.",
      "Thermal printer support.",
      "PDF and QR invoice sharing.",
      "Offline billing.",
    ],
    mockup: <BillingFeatureMockup />,
    reverse: false,
  },
  {
    id: "feature-stock",
    badge: "Inventory",
    title: "Product & Stock Management",
    description:
      "Keep your products organized and always stay informed about your available stock.",
    bullets: [
      "Product and service management.",
      "Product variants.",
      "Stock tracking.",
      "Pricing and tax management.",
      "GST configuration.",
    ],
    mockup: <StockFeatureMockup />,
    reverse: true,
  },
  {
    id: "feature-khata",
    badge: "Credit Ledger",
    title: "Customer Khata & Credit",
    description:
      "Manage customer credit without notebooks or manual calculations.",
    bullets: [
      "Customer Khata accounts.",
      "Credit sales and payments.",
      "Pending balance tracking.",
      "Partial payments.",
      "Transaction history.",
    ],
    mockup: <KhataFeatureMockup />,
    reverse: false,
  },
  {
    id: "feature-expenses",
    badge: "Finances",
    title: "Expense & Business Management",
    description:
      "Understand your business finances with organized expense and sales tracking.",
    bullets: [
      "Daily expense recording.",
      "Expense categories.",
      "Sales and revenue tracking.",
      "Profit and margin tracking.",
      "Expense breakdown.",
    ],
    mockup: <ExpenseFeatureMockup />,
    reverse: true,
  },
];

const INSIGHTS_HIGHLIGHTS = [
  "Sales trends",
  "Best-selling products",
  "Low-stock alerts",
  "Profit margins",
  "Cash flow overview",
];

const BUSINESS_CATEGORIES = [
  {
    icon: ShoppingBasket,
    title: "Retail & Supermarkets",
    description: "Fast billing, barcode scanning and stock tracking.",
  },
  {
    icon: Pill,
    title: "Pharmacies & Medical Stores",
    description: "Medicine stock and batch management.",
  },
  {
    icon: Shirt,
    title: "Clothing & Textile Shops",
    description: "Sizes, colours and product variants.",
  },
  {
    icon: Scissors,
    title: "Salons & Service Businesses",
    description: "Service billing and customer management.",
  },
  {
    icon: Wrench,
    title: "Repair & Mixed Businesses",
    description: "Products, spare parts and service charges.",
  },
];

const STEPS = [
  {
    step: "01",
    title: "Set Up Your Business",
    description: "Add your business details and configure your products.",
  },
  {
    step: "02",
    title: "Start Billing",
    description: "Create bills, accept payments and manage customer credit.",
  },
  {
    step: "03",
    title: "Track Your Business",
    description: "Monitor sales, stock, expenses and business performance.",
  },
];

export default function HomePage() {
  const [modal, setModal] = useState<ModalType>(null);

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#F7F9FC]">
      <Navbar
        onOpenDownload={() => setModal("download")}
        onOpenContact={() => setModal("contact")}
      />

      <main className="flex-1">
        {/* SECTION 1: HERO */}
        <section className="relative overflow-hidden bg-subtle-grid pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-20 lg:pb-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
              {/* Hero Copy */}
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#3867FF]/20 bg-white px-3.5 py-1.5 shadow-2xs">
                  <Store className="h-3.5 w-3.5 text-[#3867FF]" />
                  <span className="text-xs font-semibold tracking-wide text-[#101B35]">
                    Built for Everyday Business
                  </span>
                </div>

                <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-[#101B35] sm:text-5xl lg:text-[54px] lg:leading-[1.08]">
                  Your Business. Your Billing.{" "}
                  <span className="text-[#3867FF]">All in One App.</span>
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-[#697386] sm:text-lg">
                  Fast, simple POS billing, Khata, and business management for
                  your shop. Manage sales, stock, customers, and expenses — even
                  offline.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => setModal("download")}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#3867FF] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_24px_-8px_rgba(56,103,255,0.55)] transition-all hover:bg-[#2B54DB] active:scale-[0.99]"
                  >
                    <Download className="h-4 w-4" />
                    <span>Download XPOS</span>
                  </button>

                  <a
                    href="#features"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-[#101B35] shadow-2xs transition-colors hover:border-slate-300 hover:bg-slate-50"
                  >
                    <span>Explore Features</span>
                    <ArrowRight className="h-4 w-4 text-[#697386]" />
                  </a>
                </div>

                {/* Concise capability strip */}
                <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-slate-200/80 pt-6 text-xs font-medium text-[#697386]">
                  <span className="inline-flex items-center gap-1.5">
                    <Check className="h-3.5 w-3.5 text-[#3867FF]" />
                    Cash, UPI, Card &amp; Credit
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Check className="h-3.5 w-3.5 text-[#3867FF]" />
                    Works Offline
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Check className="h-3.5 w-3.5 text-[#3867FF]" />
                    GST Ready
                  </span>
                </div>
              </div>

              {/* Hero Product Visuals */}
              <div className="lg:col-span-6">
                <HeroMockups />
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: KEY BENEFITS */}
        <section className="border-y border-slate-200/80 bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {KEY_BENEFITS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <Reveal key={item.title} delay={idx * 0.06}>
                    <div className="h-full rounded-2xl border border-slate-200/80 bg-[#F7F9FC] p-6 transition-all hover:border-[#3867FF]/30 hover:bg-white hover:shadow-md">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#3867FF]/10 text-[#3867FF]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h2 className="mt-4 font-display text-base font-bold text-[#101B35]">
                        {item.title}
                      </h2>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#697386]">
                        {item.description}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 3: FEATURE SHOWCASE */}
        <section id="features" className="py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal className="mx-auto max-w-2xl text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-[#3867FF]">
                Core Capabilities
              </span>
              <h2 className="mt-2.5 font-display text-3xl font-extrabold text-[#101B35] sm:text-4xl">
                Everything Your Shop Needs. In One App.
              </h2>
            </Reveal>

            <div className="mt-16 space-y-20 lg:space-y-28">
              {FEATURE_BLOCKS.map((feature) => (
                <div
                  key={feature.id}
                  id={feature.id}
                  className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14"
                >
                  {/* Visual Column */}
                  <Reveal
                    className={`flex justify-center lg:col-span-6 ${
                      feature.reverse ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="relative flex w-full max-w-[440px] justify-center rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-8">
                      {feature.mockup}
                    </div>
                  </Reveal>

                  {/* Content Column */}
                  <Reveal
                    delay={0.08}
                    className={`lg:col-span-6 ${
                      feature.reverse ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <span className="inline-flex rounded-full bg-[#3867FF]/10 px-3 py-1 text-xs font-semibold text-[#3867FF]">
                      {feature.badge}
                    </span>
                    <h3 className="mt-3.5 font-display text-2xl font-bold text-[#101B35] sm:text-3xl">
                      {feature.title}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-[#697386]">
                      {feature.description}
                    </p>

                    <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                      {feature.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-sm text-[#172033]"
                        >
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#20C9D7]/15 text-[#0E7C86]">
                            <Check className="h-3 w-3 stroke-[2.5]" />
                          </span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 4: BUSINESS INSIGHTS */}
        <section
          id="insights"
          className="border-y border-slate-200/80 bg-white py-20 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal className="mx-auto max-w-3xl text-center">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#3867FF]/10 px-3 py-1 text-xs font-semibold text-[#3867FF]">
                <BarChart3 className="h-3.5 w-3.5" />
                <span>Business Insights</span>
              </div>
              <h2 className="mt-3 font-display text-3xl font-extrabold text-[#101B35] sm:text-4xl">
                Know What&apos;s Happening in Your Business.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#697386] sm:text-lg">
                Turn your everyday business activities into useful insights.
                Understand your sales, products, stock, profits, and cash flow.
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
                {INSIGHTS_HIGHLIGHTS.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-[#F7F9FC] px-3.5 py-1.5 text-xs font-semibold text-[#172033]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#3867FF]" />
                    {item}
                  </span>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.1} className="mt-12">
              <InsightsDashboardMockup />
            </Reveal>
          </div>
        </section>

        {/* SECTION 5: BUILT FOR DIFFERENT BUSINESSES */}
        <section id="businesses" className="py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal className="mx-auto max-w-2xl text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-[#3867FF]">
                Business Categories
              </span>
              <h2 className="mt-2.5 font-display text-3xl font-extrabold text-[#101B35] sm:text-4xl">
                One App. Different Businesses.
              </h2>
              <p className="mt-3 text-base text-[#697386]">
                Designed to adapt to how retail shops, medical stores, textile
                outlets, salons, and repair centres bill every day.
              </p>
            </Reveal>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {BUSINESS_CATEGORIES.map((biz, idx) => {
                const Icon = biz.icon;
                return (
                  <Reveal key={biz.title} delay={idx * 0.05}>
                    <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xs transition-all hover:-translate-y-0.5 hover:border-[#3867FF]/30 hover:shadow-md">
                      <div>
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#101B35] text-white">
                          <Icon className="h-5 w-5 text-[#20C9D7]" />
                        </div>
                        <h3 className="mt-5 font-display text-lg font-bold text-[#101B35]">
                          {biz.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#697386]">
                          {biz.description}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 6: HOW IT WORKS */}
        <section
          id="how-it-works"
          className="border-y border-slate-200/80 bg-white py-20 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal className="mx-auto max-w-2xl text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-[#3867FF]">
                Simple Onboarding
              </span>
              <h2 className="mt-2.5 font-display text-3xl font-extrabold text-[#101B35] sm:text-4xl">
                Get Started in Three Simple Steps.
              </h2>
            </Reveal>

            {/* Horizontal 3-step on desktop, vertical timeline on mobile */}
            <div className="relative mt-14">
              {/* Desktop connector line */}
              <div
                className="pointer-events-none absolute left-[16%] right-[16%] top-7 hidden h-px bg-slate-200 md:block"
                aria-hidden="true"
              />

              <div className="relative space-y-8 border-l-2 border-slate-200 pl-6 md:grid md:grid-cols-3 md:gap-8 md:space-y-0 md:border-l-0 md:pl-0">
                {STEPS.map((item, idx) => (
                  <Reveal key={item.step} delay={idx * 0.08} className="relative">
                    {/* Mobile timeline dot */}
                    <div
                      className="absolute -left-[31px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-[#3867FF] md:hidden"
                      aria-hidden="true"
                    />
                    <div className="flex flex-col md:items-center md:text-center">
                      <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-slate-200 bg-[#F7F9FC] font-mono text-base font-bold text-[#3867FF] shadow-2xs">
                        {item.step}
                      </div>
                      <h3 className="mt-5 font-display text-lg font-bold text-[#101B35]">
                        {item.title}
                      </h3>
                      <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#697386]">
                        {item.description}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 7: OFFLINE ADVANTAGE */}
        <section
          id="offline"
          className="relative overflow-hidden bg-[#101B35] bg-navy-grid py-20 text-white sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <Reveal className="lg:col-span-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-[#20C9D7]">
                  <WifiOff className="h-3.5 w-3.5" />
                  <span>Offline-Capable Billing</span>
                </div>

                <h2 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
                  Your Business Doesn&apos;t Stop When the Internet Does.
                </h2>

                <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                  Keep billing and managing your everyday shop activities even
                  without an internet connection.
                </p>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {[
                    "Create and print bills without Wi-Fi or mobile data",
                    "Search products and update stock locally on your phone",
                    "Record cash, card, and customer Khata entries anytime",
                    "Keep counter queues moving during network drops",
                  ].map((point) => (
                    <div
                      key={point}
                      className="flex items-start gap-2.5 rounded-2xl border border-white/10 bg-white/[0.04] p-4"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#20C9D7]" />
                      <span className="text-sm leading-snug text-slate-200">
                        {point}
                      </span>
                    </div>
                  ))}
                </div>
              </Reveal>

              <Reveal
                delay={0.1}
                className="flex justify-center lg:col-span-6"
              >
                <OfflinePhoneMockup />
              </Reveal>
            </div>
          </div>
        </section>

        {/* SECTION 8: FINAL CTA */}
        <section className="py-20 sm:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <Reveal className="rounded-3xl border border-slate-200/90 bg-white px-6 py-14 text-center shadow-[0_24px_60px_-24px_rgba(16,27,53,0.14)] sm:px-12">
              <span className="inline-flex rounded-full bg-[#3867FF]/10 px-3.5 py-1 text-xs font-semibold text-[#3867FF]">
                XPOS – Xeno POS
              </span>
              <h2 className="mt-4 font-display text-3xl font-extrabold text-[#101B35] sm:text-4xl">
                Make Your Everyday Business Simpler.
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#697386]">
                From billing and stock to customer Khata and business insights,
                manage your shop with XPOS.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                <button
                  type="button"
                  onClick={() => setModal("download")}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#3867FF] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_24px_-8px_rgba(56,103,255,0.55)] transition-all hover:bg-[#2B54DB]"
                >
                  <Download className="h-4 w-4" />
                  <span>Download XPOS</span>
                </button>
                <button
                  type="button"
                  onClick={() => setModal("contact")}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-[#F7F9FC] px-6 py-3.5 text-sm font-semibold text-[#101B35] transition-colors hover:bg-slate-100"
                >
                  <span>Contact Us</span>
                </button>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* SECTION 9: FOOTER */}
      <Footer onOpenModal={(m) => setModal(m)} />

      <ActionModal modal={modal} onClose={() => setModal(null)} />
    </div>
  );
}
