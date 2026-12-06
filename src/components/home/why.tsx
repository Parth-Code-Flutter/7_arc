import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { reasons } from "@/config/site";
import { services } from "@/config/services";

export function Why() {
  const stats = [
    { value: `${services.length}`, label: "Core service lines" },
    { value: "1", label: "Team from design to DevOps" },
    { value: "Weekly", label: "Demos of working software" },
    { value: "100%", label: "Code & IP ownership for you" },
  ];
  return <section className="section" style={{ background: "var(--bg-2)", borderBlock: "1px solid var(--line)" }}>
    <div className="container">
      <div className="why-grid">
        <div className="why-copy">
          <span className="eyebrow reveal">Why 7ARC</span>
          <h2 className="reveal">A technology partner that <span className="gradient-text">owns the outcome.</span></h2>
          <p className="lead reveal">We work like an extension of your team: transparent pricing, a working build every week, and engineers who care whether the product succeeds after launch.</p>
          <Link href="/studio" className="btn btn-ghost reveal">About the company <ArrowRight size={17}/></Link>
        </div>
        <div className="reasons">
          {reasons.map((r, i) => <div key={r.title} className="card reason reveal" style={{ ["--d" as string]: i % 2 }}>
            <span className="num">0{i + 1}</span><h3>{r.title}</h3><p>{r.line}</p>
          </div>)}
        </div>
      </div>
      <div className="stat-strip reveal">{stats.map(s => <div key={s.label} className="stat"><strong className="gradient-text">{s.value}</strong><span>{s.label}</span></div>)}</div>
    </div>
  </section>;
}
