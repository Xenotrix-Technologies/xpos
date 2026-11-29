"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X, Download } from "lucide-react";
import { XposLogo } from "./XposLogo";

interface NavbarProps {
  onOpenDownload: () => void;
  onOpenContact: () => void;
}

const NAV_LINKS = [
  { label: "Features", href: "/#features" },
  { label: "Insights", href: "/#insights" },
  { label: "Businesses", href: "/#businesses" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Offline", href: "/#offline" },
];

export function Navbar({ onOpenDownload, onOpenContact }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-[#F7F9FC]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3867FF] rounded-lg"
          aria-label="XPOS Home"
        >
          <XposLogo showSubtitle />
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#697386] transition-colors hover:text-[#101B35]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={onOpenContact}
            className="rounded-xl px-3.5 py-2 text-sm font-semibold text-[#101B35] transition-colors hover:bg-slate-200/60"
          >
            Contact Us
          </button>
          <button
            type="button"
            onClick={onOpenDownload}
            className="inline-flex items-center gap-2 rounded-xl bg-[#3867FF] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#2B54DB] active:scale-[0.99]"
          >
            <Download className="h-4 w-4" />
            <span>Download XPOS</span>
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#101B35] md:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          <nav className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#172033] hover:bg-[#F7F9FC]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenContact();
              }}
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 text-sm font-semibold text-[#101B35]"
            >
              Contact Us
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenDownload();
              }}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#3867FF] py-2.5 text-sm font-semibold text-white"
            >
              <Download className="h-4 w-4" />
              <span>Download XPOS</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
