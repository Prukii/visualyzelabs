import type { Metadata } from "next";
import { Cormorant_Garamond, Outfit, DM_Mono } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-dm-mono",
});

export const metadata: Metadata = {
  title: "SnapDescribe — AI Product Descriptions for Shopify",
  description:
    "Turn product photos into compelling, SEO-optimized descriptions instantly. Powered by GPT-4o mini.",
  openGraph: {
    title: "SnapDescribe — AI Product Descriptions for Shopify",
    description:
      "AI-powered product descriptions for your Shopify store. Boost SEO, save hours, sell more.",
    siteName: "SnapDescribe by Visualyze Labs",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${cormorant.variable} ${outfit.variable} ${dmMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
