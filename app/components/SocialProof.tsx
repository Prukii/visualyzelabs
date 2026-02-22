const items = [
  { value: "10,000+",  label: "Products Described"    },
  { value: "8",        label: "Languages Supported"   },
  { value: "< 30s",   label: "Generation Time"       },
  { value: "99%+",    label: "Accuracy Rate"         },
  { value: "1-click", label: "Publish to Shopify"    },
  { value: "Free",    label: "Plan Available"        },
];

export default function SocialProof() {
  const doubled = [...items, ...items];

  return (
    <section
      className="overflow-hidden border-y"
      style={{
        backgroundColor: "var(--surface)",
        borderColor: "var(--border)",
      }}
      aria-label="Key statistics"
    >
      {/* Top rule */}
      <div
        className="h-px w-full"
        style={{
          background:
            "linear-gradient(90deg, transparent, var(--gold-dim), rgba(201,133,29,0.3), var(--gold-dim), transparent)",
        }}
        aria-hidden="true"
      />

      <div className="py-6 relative">
        {/* Fade edges */}
        <div
          className="absolute left-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
          style={{
            background:
              "linear-gradient(to right, var(--surface), transparent)",
          }}
          aria-hidden="true"
        />
        <div
          className="absolute right-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
          style={{
            background:
              "linear-gradient(to left, var(--surface), transparent)",
          }}
          aria-hidden="true"
        />

        {/* Marquee track */}
        <div className="flex whitespace-nowrap" aria-hidden="true">
          <div className="anim-marquee flex items-center gap-0 shrink-0">
            {doubled.map((item, i) => (
              <div key={i} className="flex items-center">
                <div className="flex items-center gap-3 px-10">
                  <span
                    className="font-display font-semibold text-2xl italic"
                    style={{ color: "var(--gold-light)" }}
                  >
                    {item.value}
                  </span>
                  <span
                    className="font-label text-xs uppercase tracking-widest"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {item.label}
                  </span>
                </div>
                {/* Separator */}
                <span
                  className="w-1 h-1 rounded-full"
                  style={{ backgroundColor: "var(--border)" }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Screen-reader accessible version */}
        <div className="sr-only">
          {items.map((item) => (
            <span key={item.label}>
              {item.value} {item.label}.{" "}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom rule */}
      <div
        className="h-px w-full"
        style={{
          background:
            "linear-gradient(90deg, transparent, var(--gold-dim), rgba(201,133,29,0.3), var(--gold-dim), transparent)",
        }}
        aria-hidden="true"
      />
    </section>
  );
}
