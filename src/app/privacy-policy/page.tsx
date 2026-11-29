import type { Metadata } from "next";
import { LegalDocumentLayout } from "@/components/legal/LegalDocumentLayout";
import { LEGAL_CONFIG, type LegalSectionItem } from "@/lib/legal-config";

export const metadata: Metadata = {
  title: "Privacy Policy | XPOS – Xeno POS",
  description:
    "Read the Privacy Policy for XPOS – Xeno POS. Learn how business, billing, inventory, Khata, and device information is handled, stored locally, and protected.",
  alternates: {
    canonical: "/privacy-policy",
  },
  openGraph: {
    title: "Privacy Policy | XPOS – Xeno POS",
    description:
      "How XPOS – Xeno POS handles business, billing, customer Khata, and expense information for Indian shop owners.",
    type: "website",
    locale: "en_IN",
    siteName: "XPOS – Xeno POS",
  },
};

const PRIVACY_SECTIONS: LegalSectionItem[] = [
  { id: "introduction", title: "1. Introduction" },
  { id: "information-we-collect", title: "2. Information We Collect" },
  { id: "how-we-use-information", title: "3. How We Use Information" },
  {
    id: "offline-storage-and-sync",
    title: "4. Offline Data Storage and Cloud Synchronization",
  },
  { id: "payment-information", title: "5. Payment Information" },
  { id: "data-sharing-and-disclosure", title: "6. Data Sharing and Disclosure" },
  { id: "data-security", title: "7. Data Security" },
  { id: "data-retention-and-deletion", title: "8. Data Retention and Deletion" },
  { id: "user-responsibilities", title: "9. User Responsibilities" },
  { id: "childrens-privacy", title: "10. Children's Privacy" },
  { id: "third-party-services", title: "11. Third-Party Services" },
  { id: "changes-to-policy", title: "12. Changes to This Privacy Policy" },
  { id: "contact-information", title: "13. Contact Information" },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalDocumentLayout
      title="Privacy Policy"
      subtitle="This Privacy Policy explains how XPOS – Xeno POS handles information when business owners and authorized staff use the mobile POS billing and shop management application."
      lastUpdated={LEGAL_CONFIG.lastUpdated}
      sections={PRIVACY_SECTIONS}
    >
      {/* Pre-publication Legal Review Notice */}
      <div className="rounded-2xl border border-amber-200 bg-amber-50/80 p-4 text-xs leading-relaxed text-amber-900">
        <strong className="font-semibold">Legal Review &amp; Configuration Notice:</strong>{" "}
        Bracketed placeholders (such as entity name, registered address, and
        grievance contact details) and clauses marked for verification must be
        completed and reviewed by qualified legal counsel in India prior to
        commercial publication.
      </div>

      {/* 1. Introduction */}
      <section id="introduction" className="scroll-mt-24 space-y-3">
        <h2 className="font-display text-xl font-bold text-[#101B35]">
          1. Introduction
        </h2>
        <p className="text-[#697386]">
          XPOS – Xeno POS (&ldquo;XPOS&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;,
          or &ldquo;us&rdquo;) is a mobile point-of-sale (POS) billing and
          business management application designed for retail shops,
          supermarkets, pharmacies, clothing stores, salons, repair shops, and
          small businesses in India.
        </p>
        <p className="text-[#697386]">
          The application is operated by{" "}
          <span className="font-medium text-[#172033]">
            {LEGAL_CONFIG.companyName}
          </span>
          , located at{" "}
          <span className="font-medium text-[#172033]">
            {LEGAL_CONFIG.registeredAddress}
          </span>
          . This Privacy Policy describes what information is collected or
          entered into XPOS, how it is used, how offline and remote storage work,
          and what rights and responsibilities apply under Indian law, including
          the Digital Personal Data Protection Act, 2023 (&ldquo;DPDP Act&rdquo;)
          and the Information Technology Act, 2000 (&ldquo;IT Act&rdquo;) and
          applicable rules.
        </p>
      </section>

      {/* 2. Information We Collect */}
      <section id="information-we-collect" className="scroll-mt-24 space-y-3">
        <h2 className="font-display text-xl font-bold text-[#101B35]">
          2. Information We Collect
        </h2>
        <p className="text-[#697386]">
          Depending on how you configure and use XPOS, the application handles
          only the information necessary to provide billing, inventory, Khata,
          and expense management functionality:
        </p>
        <ul className="list-disc space-y-2 pl-5 text-[#697386]">
          <li>
            <strong className="text-[#172033]">Business Information:</strong>{" "}
            Shop or business name, business category, address, contact details,
            and GST or tax configuration details entered by you.
          </li>
          <li>
            <strong className="text-[#172033]">User Account Information:</strong>{" "}
            Account registration details such as your name, mobile number or
            email address, and login credentials where account registration is
            used.
          </li>
          <li>
            <strong className="text-[#172033]">
              Customer Information Entered by Business Users:
            </strong>{" "}
            Customer names, phone numbers, and billing or credit notes entered
            by you when creating bills or maintaining Khata accounts.
          </li>
          <li>
            <strong className="text-[#172033]">
              Product and Inventory Information:
            </strong>{" "}
            Product and service names, variants (such as size or colour), SKUs,
            barcodes, stock quantities, pricing, and applicable tax rates.
          </li>
          <li>
            <strong className="text-[#172033]">
              Billing and Transaction Records:
            </strong>{" "}
            Invoice numbers, billed items, quantities, discounts, taxes, payment
            method labels (Cash, UPI, Card, or Credit), and timestamps.
          </li>
          <li>
            <strong className="text-[#172033]">
              Customer Credit and Khata Information:
            </strong>{" "}
            Credit sales, partial payments, pending balances, and customer
            transaction histories recorded in the Khata ledger.
          </li>
          <li>
            <strong className="text-[#172033]">
              Expense and Financial Records:
            </strong>{" "}
            Daily expense entries, expense categories, and summary sales or
            margin figures generated from your entries.
          </li>
          <li>
            <strong className="text-[#172033]">
              Device Information and Application Diagnostics:
            </strong>{" "}
            Basic device model, operating system version, app version, and
            crash or error diagnostics if enabled to maintain app stability.
          </li>
          <li>
            <strong className="text-[#172033]">
              Customer Support Information:
            </strong>{" "}
            Any details you voluntarily share when contacting us for support or
            feedback.
          </li>
        </ul>
      </section>

      {/* 3. How We Use Information */}
      <section id="how-we-use-information" className="scroll-mt-24 space-y-3">
        <h2 className="font-display text-xl font-bold text-[#101B35]">
          3. How We Use Information
        </h2>
        <p className="text-[#697386]">
          Information processed through XPOS is used strictly to deliver and
          support the application&apos;s features:
        </p>
        <ul className="list-disc space-y-2 pl-5 text-[#697386]">
          <li>Generating invoices, receipts, PDF bills, and QR invoices.</li>
          <li>Managing products, variants, pricing, GST settings, and stock levels.</li>
          <li>Maintaining customer Khata accounts, credit sales, and payment logs.</li>
          <li>Tracking daily expenses, payment totals, and business reports.</li>
          <li>Providing core POS and offline billing functionality.</li>
          <li>Improving application stability, security, and performance.</li>
          <li>Responding to technical support requests and user inquiries.</li>
          <li>Complying with applicable Indian laws and regulatory obligations.</li>
        </ul>
      </section>

      {/* 4. Offline Data Storage and Cloud Synchronization */}
      <section id="offline-storage-and-sync" className="scroll-mt-24 space-y-3">
        <h2 className="font-display text-xl font-bold text-[#101B35]">
          4. Offline Data Storage and Cloud Synchronization
        </h2>
        <p className="text-[#697386]">
          XPOS is built to allow everyday billing and shop management even when
          your device does not have an active internet connection.
        </p>
        <ul className="list-disc space-y-2 pl-5 text-[#697386]">
          <li>
            <strong className="text-[#172033]">
              Local Device Storage:
            </strong>{" "}
            Bills, product catalogs, stock updates, Khata entries, and expense
            records created while offline are stored locally on your mobile
            device.
          </li>
          <li>
            <strong className="text-[#172033]">
              Remote Servers and Synchronization:
            </strong>{" "}
            Remote server storage or cloud synchronization applies only to
            features and accounts where online services are explicitly enabled
            and active. Where cloud synchronization is not enabled or not
            available in your version of the app, data remains on your local
            device and is not automatically backed up to remote servers.
          </li>
          <li>
            <strong className="text-[#172033]">
              Reconnecting to the Internet:
            </strong>{" "}
            When your device reconnects to the internet, any enabled online
            services or manual backup/sync actions (if supported in your active
            app build) will process pending updates according to the app&apos;s
            active configuration.
          </li>
        </ul>
        <p className="rounded-xl border border-slate-200 bg-[#F7F9FC] p-3.5 text-xs text-[#697386]">
          <strong className="text-[#101B35]">Review Note:</strong> Confirm the
          exact local-storage and server-sync behavior of the production mobile
          build before final publication.
        </p>
      </section>

      {/* 5. Payment Information */}
      <section id="payment-information" className="scroll-mt-24 space-y-3">
        <h2 className="font-display text-xl font-bold text-[#101B35]">
          5. Payment Information
        </h2>
        <p className="text-[#697386]">
          XPOS allows you to record the payment method used for each bill—such as{" "}
          <strong className="text-[#172033]">Cash</strong>,{" "}
          <strong className="text-[#172033]">UPI</strong>,{" "}
          <strong className="text-[#172033]">Card</strong>, or{" "}
          <strong className="text-[#172033]">Credit (Khata)</strong>—for
          accounting and receipt purposes.
        </p>
        <p className="text-[#697386]">
          XPOS acts as a billing and record-keeping tool. Unless a dedicated
          third-party payment gateway integration is explicitly enabled and
          verified in your version of the application, XPOS simply records the
          payment mode and amount entered by you and does not directly process
          card or UPI transactions, nor does it store debit/credit card numbers,
          CVV codes, or UPI PINs.
        </p>
      </section>

      {/* 6. Data Sharing and Disclosure */}
      <section id="data-sharing-and-disclosure" className="scroll-mt-24 space-y-3">
        <h2 className="font-display text-xl font-bold text-[#101B35]">
          6. Data Sharing and Disclosure
        </h2>
        <p className="text-[#697386]">
          We do not sell your business records or customer information to third
          parties for advertising or marketing purposes. Information may be
          shared only in the following limited circumstances:
        </p>
        <ul className="list-disc space-y-2 pl-5 text-[#697386]">
          <li>
            <strong className="text-[#172033]">
              Authorized Service &amp; Infrastructure Providers:
            </strong>{" "}
            Hosting, diagnostics, or support providers engaged to operate and
            maintain the service, subject to confidentiality obligations.
          </li>
          <li>
            <strong className="text-[#172033]">Payment Providers:</strong> Only
            where you choose to enable or integrate an external payment service.
          </li>
          <li>
            <strong className="text-[#172033]">
              Legal and Regulatory Authorities:
            </strong>{" "}
            Where disclosure is required by applicable Indian law, court order,
            or lawful government request.
          </li>
          <li>
            <strong className="text-[#172033]">With Your Consent:</strong> When
            you choose to share invoices (such as PDF or QR bills) or export
            records with your customers, accountants, or other parties.
          </li>
        </ul>
      </section>

      {/* 7. Data Security */}
      <section id="data-security" className="scroll-mt-24 space-y-3">
        <h2 className="font-display text-xl font-bold text-[#101B35]">
          7. Data Security
        </h2>
        <p className="text-[#697386]">
          We implement reasonable technical and organizational safeguards
          designed to protect business and customer information from
          unauthorized access, loss, or misuse. However, no mobile device,
          network, or storage system can be guaranteed to be 100% secure. You
          are also responsible for securing your mobile device with a screen
          lock, PIN, or biometric authentication and safeguarding your account
          credentials.
        </p>
      </section>

      {/* 8. Data Retention and Deletion */}
      <section id="data-retention-and-deletion" className="scroll-mt-24 space-y-3">
        <h2 className="font-display text-xl font-bold text-[#101B35]">
          8. Data Retention and Deletion
        </h2>
        <p className="text-[#697386]">
          Locally stored business and transaction records remain on your device
          until you delete them or uninstall the application. Where account or
          remote server data is maintained, we retain it for as long as your
          account is active or as necessary to provide the service and comply
          with applicable legal, tax, or accounting retention requirements.
        </p>
        <p className="text-[#697386]">
          You may request deletion of your account or remotely stored personal
          data by contacting us at{" "}
          <span className="font-medium text-[#172033]">
            {LEGAL_CONFIG.privacyEmail}
          </span>
          . Note that certain transaction or statutory records may need to be
          retained where required by Indian law.
        </p>
      </section>

      {/* 9. User Responsibilities */}
      <section id="user-responsibilities" className="scroll-mt-24 space-y-3">
        <h2 className="font-display text-xl font-bold text-[#101B35]">
          9. User Responsibilities
        </h2>
        <p className="text-[#697386]">
          When you enter customer names, phone numbers, or credit details into
          XPOS (including for billing or Khata tracking), you act as the entity
          determining why and how that customer information is collected. You
          are responsible for ensuring that you have a lawful basis and any
          required notice or consent from your customers under applicable Indian
          data protection laws before recording or sharing their personal
          information.
        </p>
      </section>

      {/* 10. Children's Privacy */}
      <section id="childrens-privacy" className="scroll-mt-24 space-y-3">
        <h2 className="font-display text-xl font-bold text-[#101B35]">
          10. Children&apos;s Privacy
        </h2>
        <p className="text-[#697386]">
          XPOS is a commercial business management application intended for use
          by adult business owners and authorized shop staff. It is not
          directed at individuals under 18 years of age, and we do not
          knowingly collect personal data from children. If you believe
          information relating to a minor has been inadvertently provided, please
          contact us so we can review and address it.
        </p>
      </section>

      {/* 11. Third-Party Services */}
      <section id="third-party-services" className="scroll-mt-24 space-y-3">
        <h2 className="font-display text-xl font-bold text-[#101B35]">
          11. Third-Party Services
        </h2>
        <p className="text-[#697386]">
          XPOS may interact with third-party hardware or software services—such
          as Bluetooth thermal printers, PDF/messaging apps used when you
          manually share an invoice, or hosting and diagnostic providers where
          applicable. Your use of third-party applications or services is
          governed by those providers&apos; respective privacy policies and
          terms.
        </p>
      </section>

      {/* 12. Changes to This Privacy Policy */}
      <section id="changes-to-policy" className="scroll-mt-24 space-y-3">
        <h2 className="font-display text-xl font-bold text-[#101B35]">
          12. Changes to This Privacy Policy
        </h2>
        <p className="text-[#697386]">
          We may update this Privacy Policy from time to time to reflect changes
          in application features, operational practices, or legal
          requirements. When we make updates, we will revise the &ldquo;Last
          Updated&rdquo; date at the top of this page and, where appropriate,
          provide notice within the application or on the website.
        </p>
      </section>

      {/* 13. Contact Information */}
      <section id="contact-information" className="scroll-mt-24 space-y-3">
        <h2 className="font-display text-xl font-bold text-[#101B35]">
          13. Contact Information
        </h2>
        <p className="text-[#697386]">
          If you have questions about this Privacy Policy, data deletion
          requests, or privacy-related concerns, please contact:
        </p>
        <div className="rounded-2xl border border-slate-200 bg-[#F7F9FC] p-5 text-sm text-[#172033]">
          <p className="font-display font-bold text-[#101B35]">
            {LEGAL_CONFIG.companyName}
          </p>
          <p className="mt-1 text-[#697386]">{LEGAL_CONFIG.registeredAddress}</p>
          <p className="mt-2 text-[#697386]">
            Privacy &amp; Support Email:{" "}
            <span className="font-medium text-[#172033]">
              {LEGAL_CONFIG.privacyEmail}
            </span>
          </p>
          <p className="mt-1 text-[#697386]">
            Grievance Officer:{" "}
            <span className="font-medium text-[#172033]">
              {LEGAL_CONFIG.grievanceOfficer}
            </span>
          </p>
        </div>
      </section>
    </LegalDocumentLayout>
  );
}
