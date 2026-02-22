import { Check } from "lucide-react";

type Plan = {
  name: string;
  price: string;
  sub: string;
  credits: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
  badge?: string;
};

const plans: Plan[] = [
  {
    name: "Free",
    price: "$0",
    sub: "forever",
    credits: "200 credits",
    features: [
      "200 AI generations",
      "All languages",
      "All tone options",
      "Community support",
    ],
    cta: "Get Started Free",
  },
  {
    name: "Starter",
    price: "$14.90",
    sub: "per month",
    credits: "3,000 credits / mo",
    features: [
      "3,000 AI generations/mo",
      "Bulk generation",
      "All languages",
      "All tone options",
      "Email support",
    ],
    cta: "Start Starter",
  },
  {
    name: "Growth",
    price: "$39.90",
    sub: "per month",
    credits: "10,000 credits / mo",
    features: [
      "10,000 AI generations/mo",
      "Bulk generation",
      "Priority processing",
      "All languages",
      "All tone options",
      "Priority support",
    ],
    cta: "Start Growth",
    highlighted: true,
    badge: "Most Popular",
  },
  {
    name: "Pro",
    price: "$99.90",
    sub: "per month",
    credits: "30,000 credits / mo",
    features: [
      "30,000 AI generations/mo",
      "Bulk generation",
      "Fastest processing",
      "All languages & tones",
      "Dedicated support",
      "Early access to new features",
    ],
    cta: "Start Pro",
  },
];

export default function Pricing() {
  return (
    <section
      id="pricing"
      style={{ backgroundColor: "var(--cream)" }}
      aria-labelledby="pricing-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">

        {/* Header */}
        <div className="mb-16">
          <p
            className="font-label text-xs uppercase tracking-widest mb-4"
            style={{ color: "var(--gold)" }}
          >
            Pricing
          </p>
          <h2
            id="pricing-heading"
            className="font-display font-semibold text-4xl md:text-5xl leading-tight"
            style={{ color: "var(--text-light)" }}
          >
            Simple, credit-based pricing.
            <br />
            <span className="italic" style={{ color: "var(--gold)" }}>
              Start free. Scale as you grow.
            </span>
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 items-stretch">
          {plans.map((plan) =>
            plan.highlighted ? (
              /* Featured card — ink dark on cream background */
              <div
                key={plan.name}
                className="relative rounded-2xl flex flex-col p-7 xl:p-8"
                style={{
                  backgroundColor: "var(--ink)",
                  border: `1px solid rgba(201, 133, 29, 0.45)`,
                  boxShadow: "0 0 0 1px rgba(201,133,29,0.15), 0 24px 60px rgba(13,11,9,0.25)",
                }}
              >
                {/* Badge */}
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span
                    className="font-label text-xs uppercase tracking-widest px-4 py-1.5 rounded-full"
                    style={{
                      backgroundColor: "var(--gold)",
                      color: "var(--ink)",
                    }}
                  >
                    {plan.badge}
                  </span>
                </div>

                <p
                  className="font-label text-xs uppercase tracking-widest mb-2"
                  style={{ color: "var(--gold-light)" }}
                >
                  {plan.name}
                </p>

                <div className="flex items-end gap-1.5 mb-1">
                  <span
                    className="font-display text-5xl font-bold"
                    style={{ color: "var(--text)" }}
                  >
                    {plan.price}
                  </span>
                  <span
                    className="text-sm mb-2"
                    style={{ color: "var(--text-muted)" }}
                  >
                    /{plan.sub}
                  </span>
                </div>

                <p
                  className="font-label text-xs mb-6"
                  style={{ color: "var(--gold-light)" }}
                >
                  {plan.credits}
                </p>

                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2 text-sm"
                      style={{ color: "var(--text)" }}
                    >
                      <Check
                        className="w-3.5 h-3.5 mt-0.5 flex-shrink-0"
                        style={{ color: "var(--teal)" }}
                        aria-hidden="true"
                      />
                      {f}
                    </li>
                  ))}
                </ul>

                <a
                  href="#"
                  aria-label={`${plan.cta} — SnapDescribe ${plan.name} plan`}
                  className="block text-center font-semibold py-3 px-6 rounded-full text-sm transition-all duration-200 hover:opacity-90 hover:scale-[1.02]"
                  style={{
                    backgroundColor: "var(--gold)",
                    color: "var(--ink)",
                  }}
                >
                  {plan.cta}
                </a>
              </div>
            ) : (
              /* Standard card — white */
              <div
                key={plan.name}
                className="relative rounded-2xl flex flex-col p-7"
                style={{
                  backgroundColor: "#FFFFFF",
                  border: "1px solid var(--cream-border)",
                }}
              >
                <p
                  className="font-label text-xs uppercase tracking-widest mb-2"
                  style={{ color: "var(--text-light-muted)" }}
                >
                  {plan.name}
                </p>

                <div className="flex items-end gap-1.5 mb-1">
                  <span
                    className="font-display text-5xl font-bold"
                    style={{ color: "var(--text-light)" }}
                  >
                    {plan.price}
                  </span>
                  <span
                    className="text-sm mb-2"
                    style={{ color: "var(--text-light-muted)" }}
                  >
                    /{plan.sub}
                  </span>
                </div>

                <p
                  className="font-label text-xs mb-6"
                  style={{ color: "var(--gold)" }}
                >
                  {plan.credits}
                </p>

                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2 text-sm"
                      style={{ color: "var(--text-light-muted)" }}
                    >
                      <Check
                        className="w-3.5 h-3.5 mt-0.5 flex-shrink-0"
                        style={{ color: "var(--gold)" }}
                        aria-hidden="true"
                      />
                      {f}
                    </li>
                  ))}
                </ul>

                <a
                  href="#"
                  aria-label={`${plan.cta} — SnapDescribe ${plan.name} plan`}
                  className="block text-center font-semibold py-3 px-6 rounded-full text-sm transition-all duration-200 hover:opacity-80"
                  style={{
                    border: "1px solid var(--cream-border)",
                    color: "var(--text-light)",
                  }}
                >
                  {plan.cta}
                </a>
              </div>
            )
          )}
        </div>

        {/* Fine print */}
        <p
          className="text-center font-label text-xs mt-10"
          style={{ color: "var(--text-light-muted)" }}
        >
          1 credit = 1 AI generation. Credits refresh monthly. Unused credits do not roll over.
        </p>
      </div>
    </section>
  );
}
