import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import { site } from "@/config/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-manrope",
});
import "./typography.css";
import "./showcase.css";
import "./entry.css";
import "./technologies.css";
import "./approach.css";
import "./universe.css";
import "./complete.css";
import "./refinement.css";
import "./company.css";

export const metadata: Metadata = {
  title: `${site.brand} — IT laboratory`,
  description: `${site.brand} designs and engineers products, platforms, and the systems that keep them running.`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="min-h-full" suppressHydrationWarning>{children}</body>
    </html>
  );
}
