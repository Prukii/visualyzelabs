import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section
      className="relative overflow-hidden dot-pattern warm-glow"
      style={{ backgroundColor: "var(--ink)" }}
      aria-label="Hero"
    >
      {/* Ambient glow orbs */}
      <div
        className="absolute -top-48 -left-32 w-[500px] h-[500px] rounded-full blur-[120px] pointer-events-none"
        style={{ backgroundColor: "rgba(201, 133, 29, 0.12)" }}
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-32 right-0 w-[400px] h-[400px] rounded-full blur-[100px] pointer-events-none"
        style={{ backgroundColor: "rgba(232, 175, 90, 0.08)" }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24 flex flex-col lg:flex-row items-center gap-16 lg:gap-10">

        {/* ── Left: Text ──────────────────────────────── */}
        <div className="flex-1 flex flex-col items-start max-w-2xl lg:max-w-none">

          {/* Headline */}
          <h1
            className="anim-fade-up delay-100 font-display font-semibold text-5xl md:text-6xl xl:text-[5.5rem] leading-[1.03] mb-6"
            style={{ color: "var(--text)", letterSpacing: "-0.01em" }}
          >
            Turn product<br />
            photos into{" "}
            <span
              className="italic"
              style={{ color: "var(--gold-light)" }}
            >
              copy<br />
              that sells.
            </span>
          </h1>

          {/* Subtitle */}
          <p
            className="anim-fade-up delay-200 text-lg leading-relaxed mb-10 max-w-lg"
            style={{ color: "var(--text-muted)" }}
          >
            SnapDescribe reads your Shopify product images and generates
            SEO-optimized titles, descriptions, and alt texts — in 8 languages,
            in under 30 seconds.
          </p>

          {/* CTAs */}
          <div className="anim-fade-up delay-300 flex flex-col sm:flex-row items-start gap-4 mb-8">
            <a
              href="#"
              aria-label="Add SnapDescribe to Shopify for free"
              className="flex items-center gap-2 font-semibold px-7 py-3.5 rounded-full text-base transition-all duration-200 hover:opacity-90 hover:scale-[1.02]"
              style={{ backgroundColor: "var(--gold)", color: "var(--ink)" }}
            >
              Add to Shopify — Free
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href="#how-it-works"
              aria-label="See how SnapDescribe works"
              className="flex items-center gap-2 font-semibold px-7 py-3.5 rounded-full text-base transition-all duration-200 hover:opacity-80"
              style={{
                border: "1px solid var(--border)",
                color: "var(--text-muted)",
              }}
            >
              See how it works
            </a>
          </div>

          {/* Trust pills */}
          <div
            className="anim-fade-up delay-400 font-label text-xs tracking-wider flex flex-wrap items-center gap-3"
            style={{ color: "var(--text-muted)" }}
          >
            <span>✓ Free plan included</span>
            <span style={{ color: "var(--border)" }}>·</span>
            <span>✓ No credit card</span>
            <span style={{ color: "var(--border)" }}>·</span>
            <span>✓ All Shopify plans</span>
          </div>
        </div>

        {/* ── Right: Floating Product Card ────────────── */}
        <div className="anim-fade-in delay-500 flex-1 flex items-center justify-center lg:justify-end w-full max-w-md lg:max-w-none lg:w-auto relative">
          {/* Ambient teal glow behind the card */}
          <div
            className="absolute inset-8 rounded-3xl blur-3xl pointer-events-none"
            style={{ backgroundColor: "rgba(232, 175, 90, 0.08)" }}
            aria-hidden="true"
          />

          {/* The floating card */}
          <div
            className="anim-float relative rounded-2xl p-5 sm:p-6 w-full max-w-[440px] teal-glow"
            style={{
              backgroundColor: "var(--surface)",
              border: "1px solid rgba(232, 175, 90, 0.22)",
            }}
          >
            {/* Window chrome */}
            <div
              className="flex items-center gap-2 mb-5 pb-4"
              style={{ borderBottom: "1px solid var(--border)" }}
            >
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: "rgba(239,68,68,0.6)" }} />
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: "rgba(245,158,11,0.6)" }} />
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: "rgba(16,185,129,0.6)" }} />
              <div
                className="flex-1 ml-2 h-4 rounded-full max-w-[150px]"
                style={{ backgroundColor: "var(--surface-2)" }}
              />
              <span className="font-label text-xs" style={{ color: "var(--teal)" }}>
                generating…
              </span>
            </div>

            {/* Card content */}
            <div className="flex gap-5">
              {/* Product image placeholder */}
              <div className="flex-shrink-0">
                <div
                  className="w-28 h-28 sm:w-32 sm:h-32 rounded-xl flex items-center justify-center"
                  style={{
                    backgroundColor: "var(--surface-2)",
                    border: "1px solid var(--border)",
                  }}
                >
                  <svg
                    className="w-9 h-9"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    style={{ color: "var(--text-muted)" }}
                  >
                    <rect x="3" y="3" width="18" height="18" rx="2" strokeWidth="1.5" />
                    <circle cx="8.5" cy="8.5" r="1.5" strokeWidth="1.5" />
                    <path d="M21 15l-5-5L5 21" strokeWidth="1.5" />
                  </svg>
                </div>
                <p
                  className="font-label text-xs text-center mt-2 truncate max-w-[128px]"
                  style={{ color: "var(--text-muted)" }}
                >
                  product-photo.jpg
                </p>
              </div>

              {/* Generated content area */}
              <div className="flex-1 space-y-3 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="font-label text-xs uppercase tracking-widest"
                    style={{ color: "var(--text-muted)" }}
                  >
                    Generated
                  </span>
                  <span
                    className="flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-full font-label"
                    style={{
                      backgroundColor: "rgba(232, 175, 90, 0.12)",
                      color: "var(--teal)",
                      border: "1px solid rgba(232, 175, 90, 0.25)",
                    }}
                  >
                    ✓ Done
                  </span>
                </div>

                {/* Title skeleton */}
                <div>
                  <p className="font-label text-xs mb-1.5" style={{ color: "var(--text-muted)" }}>
                    Title
                  </p>
                  <div
                    className="h-3 rounded-full w-3/4"
                    style={{ backgroundColor: "var(--surface-2)" }}
                  />
                </div>

                {/* Description skeleton */}
                <div>
                  <p className="font-label text-xs mb-1.5" style={{ color: "var(--text-muted)" }}>
                    Description
                  </p>
                  <div className="space-y-1.5">
                    <div className="h-2.5 rounded-full w-full" style={{ backgroundColor: "var(--surface-2)" }} />
                    <div className="h-2.5 rounded-full w-5/6" style={{ backgroundColor: "var(--surface-2)" }} />
                    <div className="h-2.5 rounded-full w-3/5" style={{ backgroundColor: "var(--surface-2)" }} />
                  </div>
                </div>

                {/* Language pills */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {["EN", "DE", "FR", "ES", "IT"].map((lang) => (
                    <span
                      key={lang}
                      className="font-label text-xs px-2 py-0.5 rounded"
                      style={{
                        backgroundColor: "var(--gold-dim)",
                        color: "var(--gold-light)",
                        border: "1px solid rgba(201, 133, 29, 0.2)",
                      }}
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
