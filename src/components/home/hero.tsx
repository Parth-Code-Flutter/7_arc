import Link from "next/link";
import { ArrowRight, Check, Rocket, ShieldCheck } from "lucide-react";

export function Hero() {
  return <section className="hero">
    <div className="hero-bg" aria-hidden="true"><span className="glow glow-a"/><span className="glow glow-b"/></div>
    <div className="container hero-grid">
      <div className="hero-copy">
        <span className="eyebrow reveal">Software development &amp; IT services</span>
        <h1 className="reveal" style={{ ["--d" as string]: 1 }}>We build software that <span className="gradient-text">moves business forward.</span></h1>
        <p className="lead reveal" style={{ ["--d" as string]: 2 }}>Web platforms, mobile apps, and AI systems, designed and engineered by one team from first idea to production launch.</p>
        <div className="hero-actions reveal" style={{ ["--d" as string]: 3 }}>
          <Link href="/contact" className="btn btn-primary">Start your project <ArrowRight size={18}/></Link>
          <Link href="/work" className="btn btn-ghost">See our work</Link>
        </div>
        <ul className="hero-points reveal" style={{ ["--d" as string]: 4 }}>
          {["Fixed quote before we start", "Weekly working builds", "100% code ownership"].map(point => <li key={point}><Check size={16}/>{point}</li>)}
        </ul>
      </div>

      <div className="console reveal" style={{ ["--d" as string]: 2 }} aria-hidden="true">
        <div className="console-window">
          <div className="console-top"><i/><i/><i/><span>7arc / project-dashboard</span></div>
          <div className="console-body">
            <div className="console-row">
              <div className="panel"><div className="panel-label">Sprint progress</div><div className="panel-value">78%<small>on track</small></div><div className="progress"><span/></div></div>
              <div className="panel"><div className="panel-label">API response</div><div className="panel-value">84ms<small>−32%</small></div>
                <svg className="chart" viewBox="0 0 200 64" preserveAspectRatio="none" fill="none"><defs><linearGradient id="chart-fill" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#f5b324" stopOpacity=".35"/><stop offset="1" stopColor="#f5b324" stopOpacity="0"/></linearGradient></defs><path d="M0 18 L25 22 L50 16 L75 30 L100 26 L125 40 L150 36 L175 48 L200 50 V64 H0Z" fill="url(#chart-fill)"/><path className="line" d="M0 18 L25 22 L50 16 L75 30 L100 26 L125 40 L150 36 L175 48 L200 50" stroke="#f5b324" strokeWidth="2"/></svg>
              </div>
            </div>
            <div className="panel"><div className="panel-label">Release checklist</div>
              <ul className="tasks">
                <li><span className="tick"><Check size={13}/></span><b>UI design</b> approved by client</li>
                <li><span className="tick"><Check size={13}/></span><b>Payments API</b> live on staging</li>
                <li><span className="tick"><Check size={13}/></span><b>Automated tests</b> 248 passing</li>
                <li><span className="tick live"/><b>Mobile app</b> in store review</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="float-card float-a"><span className="float-icon"><Rocket size={18}/></span><div><strong>Deployed to production</strong><span>v2.4.0 · just now</span></div></div>
        <div className="float-card float-b"><span className="float-icon"><ShieldCheck size={18}/></span><div><strong>Security checks</strong><span>All passed</span></div></div>
      </div>
    </div>
  </section>;
}
