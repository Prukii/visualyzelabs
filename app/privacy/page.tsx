import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy — SnapDescribe by Visualyze Labs",
  description: "Privacy Policy for SnapDescribe, the AI product description app for Shopify.",
};

const LAST_UPDATED = "February 18, 2026";
const CONTACT_EMAIL = "privacy@visualyzelabs.com";
const APP_NAME = "SnapDescribe";

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main
        className="min-h-screen"
        style={{ backgroundColor: "var(--ink)", color: "var(--text)" }}
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
          {/* Header */}
          <header
            className="text-center pb-10 mb-12"
            style={{ borderBottom: "1px solid var(--border)" }}
          >
            <p
              className="font-label text-xs tracking-widest uppercase mb-3"
              style={{ color: "var(--gold)" }}
            >
              Legal
            </p>
            <h1
              className="font-display text-4xl sm:text-5xl font-semibold mb-2"
              style={{ color: "var(--cream)" }}
            >
              Privacy Policy
            </h1>
            <p className="text-sm" style={{ color: "var(--text-muted)" }}>
              Last updated: {LAST_UPDATED}
            </p>
          </header>

          {/* Body */}
          <div className="space-y-12 text-base leading-relaxed" style={{ color: "var(--text)" }}>

            <Section title="1. Introduction">
              <p>
                Welcome to <strong style={{ color: "var(--cream)" }}>{APP_NAME}</strong> ("we",
                "our", or "us"). This Privacy Policy explains how we collect, use, disclose, and
                protect information when you use our Shopify application that automatically
                generates product descriptions from product images using artificial intelligence.
              </p>
              <p className="mt-3">
                By installing and using {APP_NAME}, you agree to the practices described in this
                policy. If you do not agree, please uninstall the application.
              </p>
            </Section>

            <Section title="2. Information We Collect">
              <Subsection title="2.1 Merchant Account Data">
                <p>
                  When you install {APP_NAME} from the Shopify App Store, we collect and store the
                  following information about your Shopify store:
                </p>
                <List
                  items={[
                    "Shop domain and name",
                    "Shopify access token (required to read and update product data)",
                    "Subscription tier and billing status",
                    "Credit balance and usage history",
                    "Installation and uninstallation timestamps",
                  ]}
                />
              </Subsection>

              <Subsection title="2.2 Product Data">
                <p>
                  To provide the description-generation service, we access and temporarily process:
                </p>
                <List
                  items={[
                    "Product titles and existing descriptions",
                    "Product image URLs (publicly accessible Shopify CDN URLs)",
                    "Generated description content before it is written back to Shopify",
                  ]}
                />
                <p className="mt-3">
                  To provide you with a history of your AI-generated content, we store the
                  generated titles, descriptions, and tags in our secure database. This data is
                  retained for as long as the app is installed on your store, allowing you to review
                  and reuse your generations. Product images themselves are never stored — only the
                  text output produced from them.
                </p>
              </Subsection>

              <Subsection title="2.3 Usage Data">
                <p>
              We automatically collect limited technical information to operate and improve the
                service, including API request logs, error logs, and aggregate usage statistics.
                These logs are retained to support the service and are reviewed periodically for
                security and performance purposes.
                </p>
              </Subsection>
            </Section>

            <Section title="3. How We Use Your Information">
              <p>We use the collected information solely to:</p>
              <List
                items={[
                  "Authenticate your store and provide the core AI description service",
                  "Track credit usage and manage your subscription plan",
                  "Respond to support requests and troubleshoot issues",
                  "Send transactional emails related to your account (e.g., credit balance alerts)",
                  "Comply with legal obligations",
                ]}
              />
              <p className="mt-3">
                We do <strong style={{ color: "var(--cream)" }}>not</strong> sell, rent, or trade
                your personal information to third parties for marketing purposes.
              </p>
            </Section>

            <Section title="4. Third-Party Services">
              <Subsection title="4.1 OpenAI">
                <p>
                  {APP_NAME} uses the{" "}
                  <ExternalLink href="https://platform.openai.com">OpenAI API</ExternalLink> to
                  analyse product images and generate descriptions. When you trigger a generation,
                  {APP_NAME} downloads the product image from Shopify&apos;s CDN, converts it into
                  a secure Base64-encoded data string, and transmits that data directly to
                  OpenAI&apos;s API for analysis. No image URLs are shared with OpenAI during this
                  process.
                </p>
                <p className="mt-3">
                  <strong style={{ color: "var(--cream)" }}>
                    OpenAI does not use data submitted via the API to train its models.
                  </strong>{" "}
                  API data is subject to OpenAI&apos;s{" "}
                  <ExternalLink href="https://openai.com/policies/api-data-usage-policies">
                    API Data Usage Policy
                  </ExternalLink>
                  .
                </p>
              </Subsection>

              <Subsection title="4.2 Supabase (Database)">
                <p>
                  Merchant account information, credit balances, and subscription records are stored
                  in a{" "}
                  <ExternalLink href="https://supabase.com">Supabase</ExternalLink> database hosted
                  on secure cloud infrastructure. Supabase employs industry-standard security
                  measures including encryption at rest and in transit.
                </p>
              </Subsection>

              <Subsection title="4.3 Shopify">
                <p>
                  As a Shopify app, we operate within Shopify&apos;s platform. Your use of Shopify
                  is subject to Shopify&apos;s own{" "}
                  <ExternalLink href="https://www.shopify.com/legal/privacy">
                    Privacy Policy
                  </ExternalLink>
                  .
                </p>
              </Subsection>
            </Section>

            <Section title="5. Data Retention">
              <p>
                We retain your store data for as long as your {APP_NAME} account is active. If you
                uninstall the application, we will delete your store&apos;s personal data within{" "}
                <strong style={{ color: "var(--cream)" }}>30 days</strong>, except where we are
                required to retain it for legal or billing compliance purposes.
              </p>
              <p className="mt-3">
              API request logs and aggregate usage statistics are retained to support the service
              and are reviewed periodically. We will implement automated retention schedules and
              notify you of any changes to this policy.
              </p>
            </Section>

            <Section title="6. Data Security">
              <p>
                We implement appropriate technical and organisational security measures to protect
                your information against unauthorised access, alteration, disclosure, or
                destruction. These measures include:
              </p>
              <List
                items={[
                  "TLS/HTTPS encryption for all data in transit",
                  "Encryption at rest for stored credentials and tokens",
                  "Access controls limiting who can view merchant data",
                  "Regular security reviews of our infrastructure",
                ]}
              />
              <p className="mt-3">
                No method of transmission over the internet is 100% secure. While we strive to
                protect your data, we cannot guarantee absolute security.
              </p>
            </Section>

            <Section title="7. GDPR Compliance">
              <p>
                If you are located in the European Economic Area (EEA) or the United Kingdom, you
                have the following rights under the General Data Protection Regulation (GDPR) and
                applicable local law:
              </p>
              <ul className="mt-4 space-y-2 pl-5" style={{ color: "var(--text)" }}>
                {[
                  ["Right of access", "request a copy of the personal data we hold about you."],
                  ["Right to rectification", "request correction of inaccurate data."],
                  ["Right to erasure", "request deletion of your personal data."],
                  ["Right to restriction", "request that we limit processing of your data."],
                  [
                    "Right to data portability",
                    "receive your data in a structured, machine-readable format.",
                  ],
                  ["Right to object", "object to processing based on legitimate interests."],
                ].map(([label, desc]) => (
                  <li key={label} className="flex gap-2">
                    <span style={{ color: "var(--gold)" }} className="mt-0.5 flex-shrink-0">
                      ›
                    </span>
                    <span>
                      <strong style={{ color: "var(--cream)" }}>{label}</strong> – {desc}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-4">
                To exercise any of these rights, contact us at{" "}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  style={{ color: "var(--teal)" }}
                  className="hover:underline"
                >
                  {CONTACT_EMAIL}
                </a>
                .
              </p>

              <Subsection title="7.1 Mandatory Shopify GDPR Webhooks">
                <p>{APP_NAME} fully implements Shopify&apos;s mandatory GDPR webhook endpoints:</p>
                <ul className="mt-3 space-y-3 pl-5">
                  {[
                    [
                      "customers/data_request",
                      "Upon receiving a customer data request from a merchant, we identify and return any personal data we hold related to that customer.",
                    ],
                    [
                      "customers/redact",
                      "Upon receiving a customer redact request, we permanently delete or anonymise any personal data associated with that customer within 30 days.",
                    ],
                    [
                      "shop/redact",
                      "Upon receiving a shop redact request (triggered 48 hours after app uninstall), we permanently delete all personal data associated with the merchant's store.",
                    ],
                  ].map(([label, desc]) => (
                    <li key={label} className="flex gap-2">
                      <span style={{ color: "var(--gold)" }} className="mt-0.5 flex-shrink-0">
                        ›
                      </span>
                      <span>
                        <strong style={{ color: "var(--cream)" }}>{label}</strong> – {desc}
                      </span>
                    </li>
                  ))}
                </ul>
              </Subsection>
            </Section>

            <Section title="8. Cookies">
              <p>
                {APP_NAME} runs inside the Shopify Admin and does not set first-party cookies on
                your storefront. Shopify and embedded app infrastructure may set session-related
                cookies as part of their standard operation.
              </p>
            </Section>

            <Section title="9. Children's Privacy">
              <p>
                {APP_NAME} is a business application intended for merchants and is not directed at
                individuals under the age of 18. We do not knowingly collect personal information
                from minors.
              </p>
            </Section>

            <Section title="10. Changes to This Policy">
              <p>
                We may update this Privacy Policy from time to time. When we do, we will revise the
                "Last updated" date at the top of this page and, where appropriate, notify you via
                email or an in-app notice. Your continued use of {APP_NAME} after changes are
                posted constitutes your acceptance of the updated policy.
              </p>
            </Section>

            <Section title="11. Contact Us">
              <p>
                If you have any questions, concerns, or requests regarding this Privacy Policy or
                the handling of your data, please contact us at:
              </p>
              <address
                className="not-italic mt-4 rounded-xl px-5 py-4 leading-loose text-sm"
                style={{
                  backgroundColor: "var(--surface-2)",
                  border: "1px solid var(--border)",
                  color: "var(--text)",
                }}
              >
                <strong style={{ color: "var(--cream)" }}>
                  {APP_NAME} by Visualyze Labs
                </strong>
                <br />
                Email:{" "}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  style={{ color: "var(--teal)" }}
                  className="hover:underline"
                >
                  {CONTACT_EMAIL}
                </a>
              </address>
            </Section>

          </div>

          <footer
            className="mt-16 pt-6 text-center text-xs"
            style={{
              borderTop: "1px solid var(--border)",
              color: "var(--text-muted)",
            }}
          >
            &copy; {new Date().getFullYear()} Visualyze Labs. All rights reserved.
          </footer>
        </div>
      </main>
      <Footer />
    </>
  );
}

/* ── Helper components ────────────────────────────────────────────────────── */

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2
        className="text-xl font-semibold mb-4 pb-2"
        style={{
          color: "var(--cream)",
          borderBottom: "1px solid var(--border)",
        }}
      >
        {title}
      </h2>
      <div style={{ color: "var(--text)" }}>{children}</div>
    </section>
  );
}

function Subsection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div
      className="mt-5 pl-4"
      style={{ borderLeft: "3px solid var(--border)" }}
    >
      <h3
        className="text-base font-semibold mb-2"
        style={{ color: "var(--cream)" }}
      >
        {title}
      </h3>
      {children}
    </div>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 space-y-2 pl-5">
      {items.map((item) => (
        <li key={item} className="flex gap-2">
          <span style={{ color: "var(--gold)" }} className="mt-0.5 flex-shrink-0">
            ›
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      style={{ color: "var(--teal)" }}
      className="hover:underline"
    >
      {children}
    </a>
  );
}
