import { Aperture } from "lucide-react";

export default function Navbar() {
  return (
    <nav
      className="sticky top-0 z-50 backdrop-blur-md border-b"
      style={{
        backgroundColor: "rgba(13, 11, 9, 0.88)",
        borderColor: "var(--border)",
      }}
      aria-label="Main navigation"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <div
              className="w-7 h-7 rounded-full flex items-center justify-center"
              style={{
                backgroundColor: "var(--gold-dim)",
                border: "1px solid rgba(201, 133, 29, 0.4)",
              }}
            >
              <Aperture
                className="w-3.5 h-3.5"
                style={{ color: "var(--gold-light)" }}
                aria-hidden="true"
              />
            </div>
            <span
              className="font-display font-semibold text-xl tracking-tight"
              style={{ color: "var(--text)" }}
            >
              SnapDescribe
            </span>
          </div>

          {/* Nav links */}
          <div className="hidden md:flex items-center gap-8">
            {["How it works", "Features", "Pricing"].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase().replace(/\s+/g, "-")}`}
                className="text-sm font-sans transition-colors duration-150 hover:text-white"
                style={{ color: "var(--text-muted)" }}
              >
                {link}
              </a>
            ))}
          </div>

          {/* CTA */}
          <a
            href="#"
            aria-label="Add SnapDescribe to Shopify for free"
            className="text-sm font-semibold px-5 py-2.5 rounded-full transition-all duration-200 hover:opacity-90 hover:scale-[1.03]"
            style={{
              backgroundColor: "var(--gold)",
              color: "var(--ink)",
            }}
          >
            Add to Shopify — Free
          </a>
        </div>
      </div>
    </nav>
  );
}
