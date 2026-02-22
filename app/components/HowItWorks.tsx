import { Upload, Sparkles, CheckCircle } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const steps: {
  number: string;
  icon: LucideIcon;
  title: string;
  body: string;
}[] = [
  {
    number: "01",
    icon: Upload,
    title: "Connect Your Store",
    body: "Install SnapDescribe from the Shopify App Store. No setup required — connect once and your products are ready to go.",
  },
  {
    number: "02",
    icon: Sparkles,
    title: "AI Analyzes Your Photos",
    body: "Our GPT-4o mini model reads your product images and understands every detail — materials, colors, shape, and use cases.",
  },
  {
    number: "03",
    icon: CheckCircle,
    title: "Publish in One Click",
    body: "Review the generated title, description, and alt texts — then save directly to your product. Done in seconds.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      style={{ backgroundColor: "var(--cream)" }}
      aria-labelledby="how-it-works-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">

        {/* Header */}
        <div className="mb-16">
          <p
            className="font-label text-xs uppercase tracking-widest mb-4"
            style={{ color: "var(--gold)" }}
          >
            How it works
          </p>
          <h2
            id="how-it-works-heading"
            className="font-display font-semibold text-4xl md:text-5xl leading-tight"
            style={{ color: "var(--text-light)" }}
          >
            Three steps from photo<br />
            <span className="italic" style={{ color: "var(--gold)" }}>
              to published.
            </span>
          </h2>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="relative rounded-2xl p-8 overflow-hidden group transition-shadow duration-300 hover:shadow-lg"
                style={{
                  backgroundColor: "#FFFFFF",
                  border: "1px solid var(--cream-border)",
                }}
              >
                {/* Large background number */}
                <span
                  className="absolute -top-4 -right-2 font-display font-bold text-[8rem] leading-none select-none pointer-events-none transition-opacity duration-300 group-hover:opacity-10"
                  style={{
                    color: "var(--cream-border)",
                    opacity: 0.6,
                  }}
                  aria-hidden="true"
                >
                  {step.number}
                </span>

                {/* Step label */}
                <p
                  className="font-label text-xs uppercase tracking-widest mb-5"
                  style={{ color: "var(--gold)" }}
                >
                  Step {step.number}
                </p>

                {/* Icon */}
                <div
                  className="flex items-center justify-center w-12 h-12 rounded-xl mb-5"
                  style={{
                    backgroundColor: "var(--gold-dim)",
                    border: "1px solid rgba(201, 133, 29, 0.25)",
                  }}
                >
                  <Icon
                    className="w-5 h-5"
                    style={{ color: "var(--gold)" }}
                    aria-hidden="true"
                  />
                </div>

                <h3
                  className="text-xl font-bold mb-3"
                  style={{ color: "var(--text-light)" }}
                >
                  {step.title}
                </h3>
                <p
                  className="leading-relaxed text-sm"
                  style={{ color: "var(--text-light-muted)" }}
                >
                  {step.body}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
