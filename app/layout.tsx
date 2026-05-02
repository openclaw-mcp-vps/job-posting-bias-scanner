import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BiasCheck — Scan Job Posts for Unconscious Bias",
  description: "AI-powered bias detection for job descriptions. Identify gendered language, age bias, and cultural assumptions. Get inclusive language suggestions instantly."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="9f6b7602-73d7-4a93-bfac-fb1f900daba3"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
