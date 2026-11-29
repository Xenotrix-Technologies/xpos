"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronDown, List, Mail } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ActionModal, type ModalType } from "@/components/ActionModal";
import type { LegalSectionItem } from "@/lib/legal-config";

interface LegalDocumentLayoutProps {
  title: string;
  subtitle: string;
  lastUpdated: string;
  sections: LegalSectionItem[];
  children: React.ReactNode;
}

export function LegalDocumentLayout({
  title,
  subtitle,
  lastUpdated,
  sections,
  children,
}: LegalDocumentLayoutProps) {
  const [modal, setModal] = useState<ModalType>(null);
  const [mobileTocOpen, setMobileTocOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F9FC] text-[#172033]">
      <Navbar
        onOpenDownload={() => setModal("download")}
        onOpenContact={() => setModal("contact")}
      />

      <main className="flex-1">
        {/* Document Header */}
        <section className="border-b border-slate-200/80 bg-white py-10 sm:py-14">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#3867FF] transition-colors hover:text-[#2B54DB]"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back to Home</span>
              </Link>
              <span className="rounded-full border border-slate-200 bg-[#F7F9FC] px-3 py-1 text-xs font-medium text-[#697386]">
                Last Updated: {lastUpdated}
              </span>
            </div>

            <h1 className="mt-6 font-display text-3xl font-extrabold tracking-tight text-[#101B35] sm:text-4xl">
              {title}
            </h1>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#697386]">
              {subtitle}
            </p>
          </div>
        </section>

        {/* Document Body + Table of Contents */}
        <section className="py-10 sm:py-14">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            {/* Mobile Collapsible TOC */}
            <div className="mb-6 lg:hidden">
              <button
                type="button"
                onClick={() => setMobileTocOpen((prev) => !prev)}
                aria-expanded={mobileTocOpen}
                className="flex w-full items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-left text-sm font-semibold text-[#101B35] shadow-2xs"
              >
                <span className="inline-flex items-center gap-2">
                  <List className="h-4 w-4 text-[#3867FF]" />
                  <span>Table of Contents</span>
                </span>
                <ChevronDown
                  className={`h-4 w-4 text-[#697386] transition-transform ${
                    mobileTocOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {mobileTocOpen && (
                <nav
                  aria-label="Document Sections"
                  className="mt-2 rounded-2xl border border-slate-200 bg-white p-3 shadow-xs"
                >
                  <ul className="space-y-1">
                    {sections.map((section) => (
                      <li key={section.id}>
                        <a
                          href={`#${section.id}`}
                          onClick={() => setMobileTocOpen(false)}
                          className="block rounded-lg px-3 py-2 text-xs font-medium text-[#697386] transition-colors hover:bg-[#F7F9FC] hover:text-[#101B35]"
                        >
                          {section.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              )}
            </div>

            <div className="grid gap-10 lg:grid-cols-12">
              {/* Desktop Sticky TOC */}
              <aside className="hidden lg:col-span-4 lg:block">
                <div className="sticky top-24 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs">
                  <p className="font-display text-xs font-bold uppercase tracking-wider text-[#101B35]">
                    On This Page
                  </p>
                  <nav aria-label="Document Sections" className="mt-3">
                    <ul className="max-h-[65vh] space-y-1 overflow-y-auto pr-1">
                      {sections.map((section) => (
                        <li key={section.id}>
                          <a
                            href={`#${section.id}`}
                            className="block rounded-lg px-2.5 py-1.5 text-xs font-medium leading-snug text-[#697386] transition-colors hover:bg-[#F7F9FC] hover:text-[#3867FF]"
                          >
                            {section.title}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </nav>

                  <div className="mt-5 border-t border-slate-100 pt-4">
                    <button
                      type="button"
                      onClick={() => setModal("contact")}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-[#F7F9FC] px-3.5 py-2.5 text-xs font-semibold text-[#101B35] transition-colors hover:bg-slate-100"
                    >
                      <Mail className="h-3.5 w-3.5 text-[#3867FF]" />
                      <span>Contact Support</span>
                    </button>
                  </div>
                </div>
              </aside>

              {/* Main Legal Content */}
              <article className="lg:col-span-8">
                <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-2xs sm:p-10">
                  <div className="space-y-10 text-[15px] leading-relaxed text-[#172033]">
                    {children}
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>
      </main>

      <Footer onOpenModal={(m) => setModal(m)} />
      <ActionModal modal={modal} onClose={() => setModal(null)} />
    </div>
  );
}
