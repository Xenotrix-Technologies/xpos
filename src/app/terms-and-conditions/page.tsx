import type { Metadata } from "next";
import { LegalDocumentLayout } from "@/components/legal/LegalDocumentLayout";
import { LEGAL_CONFIG, type LegalSectionItem } from "@/lib/legal-config";

export const metadata: Metadata = {
  title: "Terms & Conditions | XPOS – Xeno POS",
  description:
    "Read the Terms & Conditions governing the use of XPOS – Xeno POS mobile POS billing, inventory, Khata, and business management application.",
  alternates: {
    canonical: "/terms-and-conditions",
  },
  openGraph: {
    title: "Terms & Conditions | XPOS – Xeno POS",
    description:
      "Terms & Conditions for using XPOS – Xeno POS for retail billing, inventory, customer Khata, and shop management.",
    type: "website",
    locale: "en_IN",
    siteName: "XPOS – Xeno POS",
  },
};

const TERMS_SECTIONS: LegalSectionItem[] = [
  { id: "introduction-and-acceptance", title: "1. Introduction and Acceptance" },
  { id: "description-of-services", title: "2. Description of Services" },
  {
    id: "eligibility-and-registration",
    title: "3. Eligibility and Account Registration",
  },
  { id: "user-responsibilities", title: "4. User Responsibilities" },
  {
    id: "billing-and-transaction-records",
    title: "5. Billing and Transaction Records",
  },
  { id: "gst-and-tax-compliance", title: "6. GST and Tax Compliance" },
  {
    id: "customer-khata-and-credit",
    title: "7. Customer Khata and Credit Management",
  },
  {
    id: "offline-functionality-and-sync",
    title: "8. Offline Functionality and Data Synchronization",
  },
  { id: "data-ownership", title: "9. Data Ownership" },
  { id: "intellectual-property", title: "10. Intellectual Property" },
  { id: "third-party-services", title: "11. Third-Party Services" },
  {
    id: "service-availability-and-updates",
    title: "12. Service Availability and Updates",
  },
  { id: "subscription-and-fees", title: "13. Subscription and Fees" },
  {
    id: "suspension-and-termination",
    title: "14. Suspension and Termination",
  },
  { id: "limitation-of-liability", title: "15. Limitation of Liability" },
  { id: "indemnification", title: "16. Indemnification" },
  { id: "changes-to-terms", title: "17. Changes to Terms" },
  {
    id: "governing-law-and-jurisdiction",
    title: "18. Governing Law and Jurisdiction",
  },
  { id: "contact-information", title: "19. Contact Information" },
];

export default function TermsAndConditionsPage() {
  return (
    <LegalDocumentLayout
      title="Terms & Conditions"
      subtitle="These Terms & Conditions govern your access to and use of the XPOS – Xeno POS mobile application and related website."
      lastUpdated={LEGAL_CONFIG.lastUpdated}
      sections={TERMS_SECTIONS}
    >
      {/* Pre-publication Legal Review Notice */}
      <div className="rounded-2xl border border-amber-200 bg-amber-50/80 p-4 text-xs leading-relaxed text-amber-900">
        <strong className="font-semibold">Legal Review &amp; Configuration Notice:</strong>{" "}
        Bracketed placeholders (such as entity name, registered address,
        contact email, and jurisdiction) as well as commercial, liability, and
        termination clauses must be reviewed and finalized by qualified legal
        counsel in India prior to commercial launch.
      </div>

      {/* 1. Introduction and Acceptance */}
      <section id="introduction-and-acceptance" className="scroll-mt-24 space-y-3">
        <h2 className="font-display text-xl font-bold text-[#101B35]">
          1. Introduction and Acceptance
        </h2>
        <p className="text-[#697386]">
          These Terms &amp; Conditions (&ldquo;Terms&rdquo;) form a binding
          agreement between you (&ldquo;User&rdquo;, &ldquo;Business Owner&rdquo;,
          or &ldquo;you&rdquo;) and{" "}
          <span className="font-medium text-[#172033]">
            {LEGAL_CONFIG.companyName}
          </span>{" "}
          (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) regarding
          your use of the{" "}
          <strong className="text-[#172033]">XPOS – Xeno POS</strong> mobile
          application and website.
        </p>
        <p className="text-[#697386]">
          By downloading, accessing, registering for, or using XPOS, you
          acknowledge that you have read, understood, and agree to be bound by
          these Terms. If you do not agree, please do not use the application.
        </p>
      </section>

      {/* 2. Description of Services */}
      <section id="description-of-services" className="scroll-mt-24 space-y-3">
        <h2 className="font-display text-xl font-bold text-[#101B35]">
          2. Description of Services
        </h2>
        <p className="text-[#697386]">
          XPOS provides software tools to assist retail shops, supermarkets,
          pharmacies, clothing stores, salons, repair shops, and small
          businesses with everyday shop operations, including:
        </p>
        <ul className="list-disc space-y-2 pl-5 text-[#697386]">
          <li>POS billing with barcode scanning and quick product search.</li>
          <li>Product, service, variant, pricing, GST, and inventory management.</li>
          <li>Customer management and Khata credit/payment tracking.</li>
          <li>Daily expense recording and category-based expense tracking.</li>
          <li>Sales reports, profit/margin summaries, and business insights.</li>
          <li>Offline billing capabilities on the user&apos;s device.</li>
          <li>Thermal receipt printing and PDF/QR invoice sharing.</li>
        </ul>
      </section>

      {/* 3. Eligibility and Account Registration */}
      <section id="eligibility-and-registration" className="scroll-mt-24 space-y-3">
        <h2 className="font-display text-xl font-bold text-[#101B35]">
          3. Eligibility and Account Registration
        </h2>
        <p className="text-[#697386]">
          You must be at least 18 years of age and legally capable of entering
          into a binding contract under the Indian Contract Act, 1872, to use
          XPOS. If you use XPOS on behalf of a shop, firm, or company, you
          represent that you are authorized to bind that business to these
          Terms.
        </p>
        <p className="text-[#697386]">
          Where account registration is required, you must provide accurate and
          complete registration details, maintain the confidentiality of your
          login credentials, and promptly notify us of any unauthorized access.
          You are responsible for all activities conducted under your account.
        </p>
      </section>

      {/* 4. User Responsibilities */}
      <section id="user-responsibilities" className="scroll-mt-24 space-y-3">
        <h2 className="font-display text-xl font-bold text-[#101B35]">
          4. User Responsibilities
        </h2>
        <p className="text-[#697386]">When using XPOS, you agree to:</p>
        <ul className="list-disc space-y-2 pl-5 text-[#697386]">
          <li>Provide accurate and up-to-date business and product details.</li>
          <li>Maintain secure login credentials and device access controls.</li>
          <li>
            Use the application strictly for lawful commercial purposes in
            compliance with applicable Indian laws.
          </li>
          <li>
            Enter accurate billing, pricing, tax, and transaction information.
          </li>
          <li>
            Respect customer privacy and handle customer data lawfully when
            recording bills or Khata accounts.
          </li>
          <li>
            Avoid unauthorized access, tampering, automated scraping, or misuse
            of the application.
          </li>
          <li>
            Maintain appropriate independent backups or exports of your
            business records where necessary.
          </li>
        </ul>
      </section>

      {/* 5. Billing and Transaction Records */}
      <section id="billing-and-transaction-records" className="scroll-mt-24 space-y-3">
        <h2 className="font-display text-xl font-bold text-[#101B35]">
          5. Billing and Transaction Records
        </h2>
        <p className="text-[#697386]">
          You are solely responsible for verifying the accuracy of all bills,
          item prices, quantities, discounts, tax rates, payment status
          (Cash, UPI, Card, or Credit), and transaction records generated or
          stored in XPOS before issuing receipts or relying on reports.
        </p>
      </section>

      {/* 6. GST and Tax Compliance */}
      <section id="gst-and-tax-compliance" className="scroll-mt-24 space-y-3">
        <h2 className="font-display text-xl font-bold text-[#101B35]">
          6. GST and Tax Compliance
        </h2>
        <p className="text-[#697386]">
          Business owners are solely responsible for configuring applicable GST
          rates, HSN/SAC codes where required, invoice formats, tax
          classifications, and statutory filings in compliance with the Central
          Goods and Services Tax Act, 2017, applicable State GST laws, and
          related rules in India.
        </p>
        <p className="text-[#697386]">
          XPOS is a billing and business management software tool. It does not
          provide legal, tax, or accounting advice and does not replace a
          qualified Chartered Accountant or tax professional.
        </p>
      </section>

      {/* 7. Customer Khata and Credit Management */}
      <section id="customer-khata-and-credit" className="scroll-mt-24 space-y-3">
        <h2 className="font-display text-xl font-bold text-[#101B35]">
          7. Customer Khata and Credit Management
        </h2>
        <p className="text-[#697386]">
          XPOS provides digital ledger tools to record customer credit sales,
          partial payments, pending balances, and transaction history. We are
          not a party to any credit arrangement between you and your customers.
          You remain solely responsible for verifying Khata balances,
          collecting payments, and resolving any billing or credit disputes with
          your customers.
        </p>
      </section>

      {/* 8. Offline Functionality and Data Synchronization */}
      <section id="offline-functionality-and-sync" className="scroll-mt-24 space-y-3">
        <h2 className="font-display text-xl font-bold text-[#101B35]">
          8. Offline Functionality and Data Synchronization
        </h2>
        <p className="text-[#697386]">
          XPOS supports offline billing and local record-keeping on your device.
          Because offline operations rely on local device storage, uninterrupted
          availability, automatic remote synchronization, or protection against
          device loss/damage is not guaranteed unless specifically supported and
          enabled in your active version of the application. Where
          synchronization features are used, delays or data conflicts may occur
          when reconnecting after extended offline use.
        </p>
      </section>

      {/* 9. Data Ownership */}
      <section id="data-ownership" className="scroll-mt-24 space-y-3">
        <h2 className="font-display text-xl font-bold text-[#101B35]">
          9. Data Ownership
        </h2>
        <p className="text-[#697386]">
          You retain all ownership rights in the business information, product
          catalogs, bills, customer Khata entries, and expense records that you
          enter into XPOS. You grant us only the limited rights necessary to
          process, store, and display that data to operate the application
          features you use, subject to applicable law.
        </p>
      </section>

      {/* 10. Intellectual Property */}
      <section id="intellectual-property" className="scroll-mt-24 space-y-3">
        <h2 className="font-display text-xl font-bold text-[#101B35]">
          10. Intellectual Property
        </h2>
        <p className="text-[#697386]">
          The XPOS software, source code, brand name, logo, website content,
          application interface, design elements, and documentation are the
          intellectual property of{" "}
          <span className="font-medium text-[#172033]">
            {LEGAL_CONFIG.companyName}
          </span>{" "}
          or its licensors. Except as expressly permitted by applicable law,
          you may not copy, modify, reverse engineer, decompile, redistribute,
          sublicense, or commercially exploit the software without prior written
          authorization.
        </p>
      </section>

      {/* 11. Third-Party Services */}
      <section id="third-party-services" className="scroll-mt-24 space-y-3">
        <h2 className="font-display text-xl font-bold text-[#101B35]">
          11. Third-Party Services
        </h2>
        <p className="text-[#697386]">
          XPOS may work alongside third-party hardware or services (such as
          thermal printers, external sharing apps, or payment services if
          enabled). Any third-party services are governed by their own terms
          and privacy policies, and we are not responsible for their
          availability, accuracy, or conduct.
        </p>
      </section>

      {/* 12. Service Availability and Updates */}
      <section id="service-availability-and-updates" className="scroll-mt-24 space-y-3">
        <h2 className="font-display text-xl font-bold text-[#101B35]">
          12. Service Availability and Updates
        </h2>
        <p className="text-[#697386]">
          We may release application updates, feature enhancements, security
          patches, or maintenance adjustments from time to time. Certain
          features may change, be updated, or require an updated app version to
          function properly.
        </p>
      </section>

      {/* 13. Subscription and Fees */}
      <section id="subscription-and-fees" className="scroll-mt-24 space-y-3">
        <h2 className="font-display text-xl font-bold text-[#101B35]">
          13. Subscription and Fees
        </h2>
        <p className="text-[#697386]">
          If paid plans, feature tiers, or subscription services are offered or
          introduced for XPOS, the applicable pricing, billing cycle, renewal
          terms, taxes, and cancellation or refund conditions will be clearly
          communicated to you before purchase.
        </p>
        <p className="rounded-xl border border-slate-200 bg-[#F7F9FC] p-3.5 text-xs text-[#697386]">
          <strong className="text-[#101B35]">Review Note:</strong> Insert
          verified pricing, billing, and refund/cancellation terms here once
          commercial plan details are finalized.
        </p>
      </section>

      {/* 14. Suspension and Termination */}
      <section id="suspension-and-termination" className="scroll-mt-24 space-y-3">
        <h2 className="font-display text-xl font-bold text-[#101B35]">
          14. Suspension and Termination
        </h2>
        <p className="text-[#697386]">
          We may restrict, suspend, or terminate access to online services or
          user accounts if we reasonably believe there has been misuse,
          unlawful activity, a security risk, or a material violation of these
          Terms. Where practical and permitted by law, we will provide reasonable
          notice and an opportunity to clarify or appeal the decision through
          our support contact.
        </p>
      </section>

      {/* 15. Limitation of Liability */}
      <section id="limitation-of-liability" className="scroll-mt-24 space-y-3">
        <h2 className="font-display text-xl font-bold text-[#101B35]">
          15. Limitation of Liability
        </h2>
        <p className="text-[#697386]">
          To the maximum extent permitted by applicable Indian law,{" "}
          <span className="font-medium text-[#172033]">
            {LEGAL_CONFIG.companyName}
          </span>{" "}
          shall not be liable for indirect, incidental, or consequential losses,
          or for losses arising from service interruptions, user-entered billing
          or tax errors, inaccurate Khata records, device loss or local data
          loss, or failures of third-party hardware or services.
        </p>
        <p className="text-[#697386]">
          Nothing in these Terms excludes or limits liability that cannot
          legally be excluded or limited under applicable Indian law, including
          mandatory protections under consumer protection legislation.
        </p>
      </section>

      {/* 16. Indemnification */}
      <section id="indemnification" className="scroll-mt-24 space-y-3">
        <h2 className="font-display text-xl font-bold text-[#101B35]">
          16. Indemnification
        </h2>
        <p className="text-[#697386]">
          To the extent permitted by applicable law, you agree to indemnify and
          hold harmless{" "}
          <span className="font-medium text-[#172033]">
            {LEGAL_CONFIG.companyName}
          </span>{" "}
          from third-party claims, damages, or regulatory penalties arising
          directly from your unlawful use of XPOS, inaccurate tax or billing
          filings, or material breach of these Terms.
        </p>
      </section>

      {/* 17. Changes to Terms */}
      <section id="changes-to-terms" className="scroll-mt-24 space-y-3">
        <h2 className="font-display text-xl font-bold text-[#101B35]">
          17. Changes to Terms
        </h2>
        <p className="text-[#697386]">
          We may update these Terms from time to time. Updated Terms will be
          published on this page with a revised &ldquo;Last Updated&rdquo; date
          and will take effect from the date of publication unless otherwise
          stated. Continued use of XPOS after updated Terms take effect
          constitutes acceptance of the revised Terms.
        </p>
      </section>

      {/* 18. Governing Law and Jurisdiction */}
      <section id="governing-law-and-jurisdiction" className="scroll-mt-24 space-y-3">
        <h2 className="font-display text-xl font-bold text-[#101B35]">
          18. Governing Law and Jurisdiction
        </h2>
        <p className="text-[#697386]">
          These Terms are governed by and construed in accordance with the laws
          of India, subject to applicable consumer protection and other
          mandatory legal requirements. Any disputes arising out of or in
          connection with these Terms shall be subject to the competent courts
          at{" "}
          <span className="font-medium text-[#172033]">
            {LEGAL_CONFIG.jurisdiction}
          </span>
          , unless mandatory law requires otherwise.
        </p>
      </section>

      {/* 19. Contact Information */}
      <section id="contact-information" className="scroll-mt-24 space-y-3">
        <h2 className="font-display text-xl font-bold text-[#101B35]">
          19. Contact Information
        </h2>
        <p className="text-[#697386]">
          For questions, complaints, or legal notices regarding these Terms
          &amp; Conditions, please contact:
        </p>
        <div className="rounded-2xl border border-slate-200 bg-[#F7F9FC] p-5 text-sm text-[#172033]">
          <p className="font-display font-bold text-[#101B35]">
            {LEGAL_CONFIG.companyName}
          </p>
          <p className="mt-1 text-[#697386]">{LEGAL_CONFIG.registeredAddress}</p>
          <p className="mt-2 text-[#697386]">
            Support &amp; Legal Notices Email:{" "}
            <span className="font-medium text-[#172033]">
              {LEGAL_CONFIG.supportEmail}
            </span>
          </p>
        </div>
      </section>
    </LegalDocumentLayout>
  );
}
