"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "Do I need a credit card to start?",
    answer:
      "No. The Free plan is completely free — just install the app and you get 200 credits immediately. No payment information required.",
  },
  {
    question: "What counts as one credit?",
    answer:
      "One credit = one AI generation for one product in one language. Generating descriptions in 3 languages costs 3 credits.",
  },
  {
    question: "Which Shopify plans are supported?",
    answer:
      "SnapDescribe works on all Shopify plans — Basic, Shopify, Advanced, and Plus.",
  },
  {
    question: "Can I generate descriptions in bulk?",
    answer:
      "Yes! Starter, Growth, and Pro plans include bulk generation — process your entire product catalog in one click.",
  },
  {
    question: "What languages are supported?",
    answer:
      "English, German, French, Spanish, Italian, Polish, Portuguese, and Hungarian.",
  },
  {
    question: "How accurate is the AI?",
    answer:
      "GPT-4o mini delivers fast, accurate image understanding. Results are typically 90%+ usable with minor edits.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  function toggle(index: number) {
    setOpenIndex(openIndex === index ? null : index);
  }

  return (
    <section
      style={{ backgroundColor: "var(--cream)" }}
      aria-labelledby="faq-heading"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">

        {/* Header */}
        <div className="mb-14">
          <p
            className="font-label text-xs uppercase tracking-widest mb-4"
            style={{ color: "var(--gold)" }}
          >
            FAQ
          </p>
          <h2
            id="faq-heading"
            className="font-display font-semibold text-4xl md:text-5xl leading-tight"
            style={{ color: "var(--text-light)" }}
          >
            Questions,{" "}
            <span className="italic" style={{ color: "var(--gold)" }}>
              answered.
            </span>
          </h2>
        </div>

        {/* Accordion */}
        <div className="space-y-0">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const isLast = index === faqs.length - 1;
            return (
              <div
                key={faq.question}
                style={{
                  borderBottom: isLast ? "none" : "1px solid var(--cream-border)",
                }}
              >
                <button
                  onClick={() => toggle(index)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                  className="w-full flex items-center justify-between py-6 text-left group"
                >
                  <span
                    className="font-semibold pr-8 text-base transition-colors duration-150 group-hover:opacity-80"
                    style={{ color: "var(--text-light)" }}
                  >
                    {faq.question}
                  </span>
                  <span
                    className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center transition-colors duration-200"
                    style={{
                      backgroundColor: isOpen ? "var(--gold)" : "var(--cream-border)",
                      color: isOpen ? "var(--ink)" : "var(--text-light-muted)",
                    }}
                    aria-hidden="true"
                  >
                    {isOpen ? (
                      <Minus className="w-3.5 h-3.5" />
                    ) : (
                      <Plus className="w-3.5 h-3.5" />
                    )}
                  </span>
                </button>

                <div
                  id={`faq-answer-${index}`}
                  className={`accordion-content ${isOpen ? "open" : ""}`}
                >
                  <p
                    className="pb-6 leading-relaxed text-sm"
                    style={{ color: "var(--text-light-muted)" }}
                  >
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
