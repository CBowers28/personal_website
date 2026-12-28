import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Christopher Bowers",
  description:
    "I'm Chris. I build software at The Feed in Boulder and I'm finishing a master's in computer science at UF.",
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className="fw">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
