import { ArrowRight } from "lucide-react";

export default function CTABanner() {
  return (
    <section
      className="relative overflow-hidden"
      style={{ backgroundColor: "var(--ink)" }}
      aria-labelledby="cta-banner-heading"
    >
      {/* Warm amber radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 90% 80% at 50% 120%, rgba(201, 133, 29, 0.22) 0%, transparent 65%)",
        }}
        aria-hidden="true"
      />

      {/* Top border accent */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(201,133,29,0.5) 30%, rgba(232,175,90,0.8) 50%, rgba(201,133,29,0.5) 70%, transparent 100%)",
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 text-center">

        {/* Eyebrow */}
        <p
          className="font-label text-xs uppercase tracking-widest mb-6"
          style={{ color: "var(--gold-light)" }}
        >
          Get started today
        </p>

        <h2
          id="cta-banner-heading"
          className="font-display font-semibold text-4xl md:text-5xl lg:text-6xl leading-tight mb-6"
          style={{ color: "var(--text)" }}
        >
          Ready to write better product<br />
          <span className="italic" style={{ color: "var(--gold-light)" }}>
            descriptions — on autopilot?
          </span>
        </h2>

        <p
          className="text-base mb-10 max-w-lg mx-auto"
          style={{ color: "var(--text-muted)" }}
        >
          Join thousands of Shopify merchants saving hours every week with AI-powered copy.
        </p>

        <a
          href="#"
          aria-label="Add SnapDescribe to Shopify for free"
          className="inline-flex items-center gap-2.5 font-semibold px-8 py-4 rounded-full text-base transition-all duration-200 hover:opacity-90 hover:scale-[1.02]"
          style={{
            backgroundColor: "var(--gold)",
            color: "var(--ink)",
          }}
        >
          Add SnapDescribe to Shopify — It&apos;s Free
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </a>

        <p
          className="font-label text-xs tracking-wider mt-8 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-5"
          style={{ color: "var(--text-muted)" }}
        >
          <span>✓ Free plan</span>
          <span style={{ color: "var(--border)" }}>·</span>
          <span>✓ No credit card</span>
          <span style={{ color: "var(--border)" }}>·</span>
          <span>✓ Cancel anytime</span>
        </p>
      </div>
    </section>
  );
}
