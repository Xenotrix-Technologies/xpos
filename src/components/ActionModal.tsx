"use client";

import React, { useState } from "react";
import { CheckCircle2, Mail, MapPin, Smartphone, X } from "lucide-react";
import { LEGAL_CONFIG } from "@/lib/legal-config";

export type ModalType = "download" | "contact" | null;

interface ActionModalProps {
  modal: ModalType;
  onClose: () => void;
}

export function ActionModal({ modal, onClose }: ActionModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [contactValue, setContactValue] = useState("");
  const [shopName, setShopName] = useState("");

  if (!modal) return null;

  const handleClose = () => {
    setSubmitted(false);
    setContactValue("");
    setShopName("");
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactValue.trim()) return;
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#101B35]/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-7">
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close dialog"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-[#697386] transition-colors hover:bg-slate-100 hover:text-[#101B35]"
        >
          <X className="h-4 w-4" />
        </button>

        {modal === "download" && (
          <>
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#3867FF]/10 text-[#3867FF]">
              <Smartphone className="h-5 w-5" />
            </div>
            <h3 className="mt-4 font-display text-xl font-bold text-[#101B35]">
              Get XPOS for Your Shop
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#697386]">
              Official Google Play and App Store links will appear here as soon
              as the store listings are live. Leave your mobile number or email
              to receive the direct download link when ready.
            </p>

            {submitted ? (
              <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
                <div className="flex items-center gap-2 font-semibold">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  <span>Request Noted</span>
                </div>
                <p className="mt-1 text-xs text-emerald-700">
                  We&apos;ve recorded your details ({contactValue}). You will
                  receive the XPOS download link as soon as it is published.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-[#172033]">
                    Shop / Business Name (Optional)
                  </label>
                  <input
                    type="text"
                    value={shopName}
                    onChange={(e) => setShopName(e.target.value)}
                    placeholder="e.g. Malabar Supermart, Kochi"
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-[#F7F9FC] px-3.5 py-2.5 text-sm text-[#172033] outline-none focus:border-[#3867FF] focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#172033]">
                    Mobile Number or Email *
                  </label>
                  <input
                    type="text"
                    required
                    value={contactValue}
                    onChange={(e) => setContactValue(e.target.value)}
                    placeholder="+91 98XXX XXXXX or you@shop.in"
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-[#F7F9FC] px-3.5 py-2.5 text-sm text-[#172033] outline-none focus:border-[#3867FF] focus:bg-white"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-xl bg-[#3867FF] py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2B54DB]"
                >
                  Notify Me with Download Link
                </button>
              </form>
            )}
          </>
        )}

        {modal === "contact" && (
          <>
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#3867FF]/10 text-[#3867FF]">
              <Mail className="h-5 w-5" />
            </div>
            <h3 className="mt-4 font-display text-xl font-bold text-[#101B35]">
              Contact XPOS Team
            </h3>
            <p className="mt-2 text-sm text-[#697386]">
              Have questions about setting up XPOS for your retail shop,
              pharmacy, textile store, or service business?
            </p>

            <div className="mt-4 space-y-2 rounded-2xl border border-slate-200/80 bg-[#F7F9FC] p-3.5 text-xs text-[#172033]">
              <div className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-[#3867FF]" />
                <span>{LEGAL_CONFIG.supportEmail}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-[#3867FF]" />
                <span>Kerala, India</span>
              </div>
            </div>

            {submitted ? (
              <div className="mt-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
                <div className="flex items-center gap-2 font-semibold">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  <span>Message Received</span>
                </div>
                <p className="mt-1 text-xs text-emerald-700">
                  Thank you for reaching out. Our team will get back to you at{" "}
                  {contactValue}.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-4 space-y-3">
                <input
                  type="text"
                  required
                  value={contactValue}
                  onChange={(e) => setContactValue(e.target.value)}
                  placeholder="Your phone number or email *"
                  className="w-full rounded-xl border border-slate-200 bg-[#F7F9FC] px-3.5 py-2.5 text-sm text-[#172033] outline-none focus:border-[#3867FF] focus:bg-white"
                />
                <textarea
                  rows={3}
                  value={shopName}
                  onChange={(e) => setShopName(e.target.value)}
                  placeholder="Tell us about your business or question..."
                  className="w-full rounded-xl border border-slate-200 bg-[#F7F9FC] px-3.5 py-2.5 text-sm text-[#172033] outline-none focus:border-[#3867FF] focus:bg-white"
                />
                <button
                  type="submit"
                  className="w-full rounded-xl bg-[#101B35] py-3 text-sm font-semibold text-white transition-colors hover:bg-[#19294F]"
                >
                  Send Inquiry
                </button>
              </form>
            )}
          </>
        )}
      </div>
    </div>
  );
}
