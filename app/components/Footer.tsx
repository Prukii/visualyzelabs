import { Aperture } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer
      className="border-t"
      style={{
        backgroundColor: "var(--surface)",
        borderColor: "var(--border)",
      }}
      aria-label="Site footer"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col sm:flex-row items-center sm:items-start justify-between gap-6">

          {/* Brand */}
          <div className="flex flex-col items-center sm:items-start gap-1.5">
            <div className="flex items-center gap-2">
              <div
                className="w-6 h-6 rounded-full flex items-center justify-center"
                style={{
                  backgroundColor: "var(--gold-dim)",
                  border: "1px solid rgba(201, 133, 29, 0.35)",
                }}
              >
                <Aperture
                  className="w-3 h-3"
                  style={{ color: "var(--gold-light)" }}
                  aria-hidden="true"
                />
              </div>
              <span
                className="font-display font-semibold text-base"
                style={{ color: "var(--text)" }}
              >
                SnapDescribe
              </span>
              <span
                className="font-label text-xs"
                style={{ color: "var(--text-muted)" }}
              >
                by Visualyze Labs
              </span>
            </div>
            <p
              className="font-label text-xs"
              style={{ color: "var(--text-muted)" }}
            >
              &copy; 2026 Visualyze Labs. All rights reserved.
            </p>
          </div>

          {/* Legal links */}
          <nav aria-label="Legal links">
            <ul className="flex items-center gap-6">
              <li>
                <Link
                  href="/privacy"
                  className="font-label text-xs uppercase tracking-widest transition-colors duration-150 hover:opacity-100"
                  style={{ color: "var(--text-muted)" }}
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="font-label text-xs uppercase tracking-widest transition-colors duration-150 hover:opacity-100"
                  style={{ color: "var(--text-muted)" }}
                >
                  Terms of Service
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
