import type { ReactNode } from "react";

export function PageHero({ eyebrow, title, children }: { eyebrow: string; title: ReactNode; children?: ReactNode }) {
  return <section className="page-hero">
    <div className="hero-bg" aria-hidden="true"><span className="glow glow-a"/></div>
    <div className="container">
      <span className="eyebrow reveal">{eyebrow}</span>
      <h1 className="reveal" style={{ ["--d" as string]: 1 }}>{title}</h1>
      {children && <div className="lead reveal" style={{ ["--d" as string]: 2 }}>{children}</div>}
    </div>
  </section>;
}
