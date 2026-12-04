import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import "./theme.css";
import "./studio-site.css";

export const metadata: Metadata = {
  title: { default: "7ARC Labs — Product design & software engineering", template: "%s — 7ARC Labs" },
  description: "An independent software studio in Bhilwara building web platforms, Flutter apps, and applied AI systems.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <a className="skip" href="#content">Skip to content</a>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
