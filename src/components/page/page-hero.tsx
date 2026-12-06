import type { ReactNode } from "react";

export function PageHero({ eyebrow, title, children }: { eyebrow: string; title: ReactNode; children?: ReactNode }) {
  return <section className="page-hero">
    <div className="hero-bg" aria-hidden="true"><span className="glow glow-a"/></div>
    <div className="container">
      <span className="eyebrow rise">{eyebrow}</span>
      <h1 className="rise" style={{ ["--d" as string]: 1 }}>{title}</h1>
      {children && <div className="lead rise" style={{ ["--d" as string]: 2 }}>{children}</div>}
    </div>
  </section>;
}
