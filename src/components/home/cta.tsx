import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { site } from "@/config/site";

export function Cta() {
  return <section className="section" style={{ paddingTop: 0 }}>
    <div className="container">
      <div className="cta reveal">
        <span className="eyebrow">Let’s talk</span>
        <h2>Have an idea? <span className="gradient-text">Let’s build it.</span></h2>
        <p className="lead">Share a short brief and we’ll come back with a clear scope, timeline, and fixed quote.</p>
        <div className="hero-actions" style={{ justifyContent: "center" }}>
          <Link href="/contact" className="btn btn-primary">Start your project <ArrowRight size={18}/></Link>
          <a href={`tel:${site.phoneHref}`} className="btn btn-ghost"><Phone size={17}/> {site.phoneDisplay}</a>
        </div>
      </div>
    </div>
  </section>;
}
