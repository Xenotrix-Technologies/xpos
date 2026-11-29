import React from "react";
import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import { XposLogo } from "./XposLogo";
import type { ModalType } from "./ActionModal";
import { LEGAL_CONFIG } from "@/lib/legal-config";

interface FooterProps {
  onOpenModal: (modal: ModalType) => void;
}

export function Footer({ onOpenModal }: FooterProps) {
  return (
    <footer className="border-t border-slate-200/80 bg-[#101B35] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block">
              <XposLogo variant="light" showSubtitle />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
              Fast, simple mobile POS billing, customer Khata, inventory, and
              expense management built for everyday Indian shops and small
              businesses.
            </p>
            <div className="mt-5 space-y-2 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-[#20C9D7]" />
                <button
                  type="button"
                  onClick={() => onOpenModal("contact")}
                  className="hover:text-white"
                >
                  {LEGAL_CONFIG.supportEmail}
                </button>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-[#20C9D7]" />
                <span>Kerala, India</span>
              </div>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h4 className="font-display text-xs font-bold uppercase tracking-wider text-white">
              Navigation
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/#features" className="hover:text-white">
                  Features
                </Link>
              </li>
              <li>
                <Link href="/#insights" className="hover:text-white">
                  Business Insights
                </Link>
              </li>
              <li>
                <Link href="/#how-it-works" className="hover:text-white">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/#offline" className="hover:text-white">
                  Offline Advantage
                </Link>
              </li>
            </ul>
          </div>

          {/* Features */}
          <div className="lg:col-span-3">
            <h4 className="font-display text-xs font-bold uppercase tracking-wider text-white">
              Features
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/#feature-billing" className="hover:text-white">
                  Fast &amp; Easy Billing
                </Link>
              </li>
              <li>
                <Link href="/#feature-stock" className="hover:text-white">
                  Product &amp; Stock Management
                </Link>
              </li>
              <li>
                <Link href="/#feature-khata" className="hover:text-white">
                  Customer Khata &amp; Credit
                </Link>
              </li>
              <li>
                <Link href="/#feature-expenses" className="hover:text-white">
                  Expense &amp; Business Tracking
                </Link>
              </li>
            </ul>
          </div>

          {/* Supported Businesses */}
          <div className="lg:col-span-3">
            <h4 className="font-display text-xs font-bold uppercase tracking-wider text-white">
              Supported Businesses
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/#businesses" className="hover:text-white">
                  Retail &amp; Supermarkets
                </Link>
              </li>
              <li>
                <Link href="/#businesses" className="hover:text-white">
                  Pharmacies &amp; Medical Stores
                </Link>
              </li>
              <li>
                <Link href="/#businesses" className="hover:text-white">
                  Clothing &amp; Textile Shops
                </Link>
              </li>
              <li>
                <Link href="/#businesses" className="hover:text-white">
                  Salons &amp; Repair Businesses
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>© 2026 XPOS – Xeno POS. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-white">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
