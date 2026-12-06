import type { Metadata, Viewport } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { RevealObserver } from "@/components/reveal-observer";
import { Spotlight } from "@/components/spotlight";
import "./site.css";

export const metadata: Metadata = {
  title: { default: "7ARC Labs — Software development & IT services", template: "%s — 7ARC Labs" },
  description: "7ARC Labs designs and builds web platforms, mobile apps, and AI systems for growing businesses. One team from idea to launch.",
};

export const viewport: Viewport = { themeColor: "#08080a" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <a className="skip" href="#content">Skip to content</a>
        <SiteHeader />
        {children}
        <SiteFooter />
        <RevealObserver />
        <Spotlight />
      </body>
    </html>
  );
}
