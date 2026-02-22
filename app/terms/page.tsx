import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "Terms of Service — SnapDescribe by Visualyze Labs",
  description: "Terms of Service for SnapDescribe, the AI product description app for Shopify.",
};

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <main className="bg-white min-h-screen">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <h1 className="text-4xl font-extrabold text-slate-900 mb-3">
            Terms of Service
          </h1>
          <p className="text-sm text-slate-500 mb-10">
            Last updated: <time dateTime="2026-02-21">February 21, 2026</time>
          </p>

          <div className="space-y-8 text-slate-700 leading-relaxed">
            <section>
              <p>
                These Terms of Service (&quot;Terms&quot;) govern your use of SnapDescribe, provided by Visualyze Labs (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;). By installing or using the App, you agree to these Terms. This policy is effective as of February 21, 2026. Full terms coming soon. Contact us at{" "}
                <a
                  href="mailto:support@visualyzelabs.com"
                  className="text-indigo-600 hover:underline"
                >
                  support@visualyzelabs.com
                </a>
                .
              </p>
            </section>

            <section aria-labelledby="acceptable-use-heading">
              <h2 id="acceptable-use-heading" className="text-2xl font-bold text-slate-900 mb-3">
                1. Acceptable Use
              </h2>
              <p>You agree to use SnapDescribe only for lawful purposes and in accordance with these Terms. You may not:</p>
              <ul className="list-disc pl-6 space-y-2 mt-3">
                <li>Use the App to generate content that is illegal, harmful, fraudulent, or deceptive.</li>
                <li>Attempt to reverse-engineer, scrape, or abuse the App&apos;s API or credit system.</li>
                <li>Resell or sublicense access to the App or its generated content as a competing service.</li>
                <li>Use the App in ways that violate Shopify&apos;s Partner Program Agreement or Acceptable Use Policy.</li>
              </ul>
            </section>

            <section aria-labelledby="credits-heading">
              <h2 id="credits-heading" className="text-2xl font-bold text-slate-900 mb-3">
                2. Credit System
              </h2>
              <p>
                SnapDescribe operates on a credit-based system. Each AI generation consumes one credit. Credits are allocated per plan tier:
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-3">
                <li><strong>Free:</strong> 200 credits (one-time on install).</li>
                <li><strong>Starter:</strong> 3,000 credits per billing month.</li>
                <li><strong>Growth:</strong> 10,000 credits per billing month.</li>
                <li><strong>Pro:</strong> 30,000 credits per billing month.</li>
              </ul>
              <p className="mt-3">
                Credits refresh at the start of each billing cycle. Unused credits do not roll over to the next month and have no cash value.
              </p>
            </section>

            <section aria-labelledby="subscription-heading">
              <h2 id="subscription-heading" className="text-2xl font-bold text-slate-900 mb-3">
                3. Subscription Terms
              </h2>
              <p>
                Paid plans are billed monthly through Shopify&apos;s billing system. Subscriptions automatically renew each billing cycle unless cancelled. You may cancel your subscription at any time from within the Shopify App admin. Cancellation takes effect at the end of the current billing period, after which your account reverts to the Free plan.
              </p>
            </section>

            <section aria-labelledby="refunds-heading">
              <h2 id="refunds-heading" className="text-2xl font-bold text-slate-900 mb-3">
                4. No Refund Policy for Used Credits
              </h2>
              <p>
                All sales are final. We do not issue refunds for credits that have been consumed, partially used billing periods, or plan upgrades. If you experience a technical issue resulting in credits being debited without a successful generation, please contact{" "}
                <a
                  href="mailto:support@visualyzelabs.com"
                  className="text-indigo-600 hover:underline"
                >
                  support@visualyzelabs.com
                </a>{" "}
                and we will investigate on a case-by-case basis.
              </p>
            </section>

            <section aria-labelledby="disclaimer-heading">
              <h2 id="disclaimer-heading" className="text-2xl font-bold text-slate-900 mb-3">
                5. Disclaimer of Warranties
              </h2>
              <p>
                SnapDescribe is provided &quot;as is&quot; without warranties of any kind. AI-generated content may require editing before publication. Visualyze Labs is not responsible for the accuracy, completeness, or suitability of any generated descriptions for your specific business needs.
              </p>
            </section>

            <section aria-labelledby="terms-contact-heading">
              <h2 id="terms-contact-heading" className="text-2xl font-bold text-slate-900 mb-3">
                6. Contact Us
              </h2>
              <p>
                For questions about these Terms, contact us at{" "}
                <a
                  href="mailto:support@visualyzelabs.com"
                  className="text-indigo-600 hover:underline"
                >
                  support@visualyzelabs.com
                </a>
                .
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
