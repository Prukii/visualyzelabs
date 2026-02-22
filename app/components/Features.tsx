import { ImageIcon, Layers, Globe, Search, Sliders, Zap } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const features: {
  num: string;
  icon: LucideIcon;
  title: string;
  body: string;
}[] = [
  {
    num: "01",
    icon: ImageIcon,
    title: "AI Image Analysis",
    body: "Upload up to 3 photos per product. GPT-4o mini identifies materials, colors, shape, and use cases with fast, reliable accuracy.",
  },
  {
    num: "02",
    icon: Layers,
    title: "Bulk Generation",
    body: "Process your entire catalog at once. Smart batching handles 10 products per batch with automatic rate-limit protection.",
  },
  {
    num: "03",
    icon: Globe,
    title: "8 Languages",
    body: "Generate descriptions in English, German, French, Spanish, Italian, Polish, Portuguese, and Hungarian simultaneously.",
  },
  {
    num: "04",
    icon: Search,
    title: "SEO Optimized",
    body: "Every description includes keyword-rich titles, body copy, bullet points, and alt text tags — ready for search engines to index.",
  },
  {
    num: "05",
    icon: Sliders,
    title: "Tone of Voice",
    body: "Choose from Professional, Luxury/Elegant, Witty/Funny, Minimalist, or Persuasive/Sales-focused writing styles.",
  },
  {
    num: "06",
    icon: Zap,
    title: "One-Click Save",
    body: "Descriptions are saved directly to your Shopify product — title, body HTML, and image alt texts updated instantly.",
  },
];

export default function Features() {
  return (
    <section
      className="dot-pattern"
      style={{ backgroundColor: "var(--ink)" }}
      aria-labelledby="features-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <p
              className="font-label text-xs uppercase tracking-widest mb-4"
              style={{ color: "var(--gold)" }}
            >
              Features
            </p>
            <h2
              id="features-heading"
              className="font-display font-semibold text-4xl md:text-5xl leading-tight"
              style={{ color: "var(--text)" }}
            >
              Everything you need<br />
              <span className="italic" style={{ color: "var(--gold-light)" }}>
                to scale your catalog.
              </span>
            </h2>
          </div>
          <p
            className="text-base leading-relaxed max-w-xs"
            style={{ color: "var(--text-muted)" }}
          >
            One app. Six powerful capabilities.<br />
            Zero manual copywriting.
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px"
          style={{ border: "1px solid var(--border)", borderRadius: "1rem", overflow: "hidden" }}
        >
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="relative p-7 group transition-colors duration-200 hover:z-10"
                style={{
                  backgroundColor: "var(--surface)",
                  borderRight: idx % 3 !== 2 ? "1px solid var(--border)" : "none",
                  borderBottom: idx < 3 ? "1px solid var(--border)" : "none",
                }}
              >
                {/* Hover teal accent line */}
                <div
                  className="absolute top-0 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full"
                  style={{ backgroundColor: "var(--teal)" }}
                  aria-hidden="true"
                />

                {/* Number */}
                <span
                  className="font-label text-xs mb-5 block"
                  style={{ color: "var(--text-muted)" }}
                >
                  {feature.num}
                </span>

                {/* Icon */}
                <div
                  className="flex items-center justify-center w-10 h-10 rounded-lg mb-4 transition-colors duration-200 group-hover:bg-[rgba(201,133,29,0.2)]"
                  style={{ backgroundColor: "var(--gold-dim)" }}
                >
                  <Icon
                    className="w-4 h-4 transition-colors duration-200"
                    style={{ color: "var(--gold-light)" }}
                    aria-hidden="true"
                  />
                </div>

                <h3
                  className="text-base font-bold mb-2"
                  style={{ color: "var(--text)" }}
                >
                  {feature.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "var(--text-muted)" }}
                >
                  {feature.body}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
