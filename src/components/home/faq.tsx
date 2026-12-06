import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import { faqs } from "@/config/site";

export function Faq() {
  return <section className="section" id="faq">
    <div className="container faq-grid">
      <div className="faq-intro">
        <span className="eyebrow reveal">FAQ</span>
        <h2 className="h2 reveal">Questions, <span className="gradient-text">answered.</span></h2>
        <p className="lead reveal">Can’t find what you’re looking for? Tell us about your project.</p>
        <Link href="/contact" className="text-link reveal">Ask us directly <ArrowRight size={17}/></Link>
      </div>
      <div className="faq-list">
        {faqs.map(([q, a], i) => <details key={q} className="faq-item reveal" style={{ ["--d" as string]: i }} open={i === 0 || undefined}>
          <summary>{q}<Plus size={20}/></summary><p>{a}</p>
        </details>)}
      </div>
    </div>
  </section>;
}
