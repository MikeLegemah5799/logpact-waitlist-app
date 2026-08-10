import type { Metadata } from "next";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "LogPact — Walk Into Your Next Promo Case Already Written",
  description:
    "LogPact turns a year of scattered wins into a tailored, evidence-backed case — mapped to your rubric, not a guess. Join the waitlist.",
  openGraph: {
    title: "LogPact — Walk Into Your Next Promo Case Already Written",
    description:
      "LogPact turns a year of scattered wins into a tailored, evidence-backed case — mapped to your rubric, not a guess. Join the waitlist.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "LogPact — Walk Into Your Next Promo Case Already Written",
    description:
      "LogPact turns a year of scattered wins into a tailored, evidence-backed case — mapped to your rubric, not a guess. Join the waitlist.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
