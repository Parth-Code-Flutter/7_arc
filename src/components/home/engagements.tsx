import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { engagements } from "@/config/site";

export function Engagements() {
  return <section className="section">
    <div className="container">
      <div className="section-head">
        <div><span className="eyebrow reveal">Ways to work with us</span><h2 className="reveal">Where do you need <span className="gradient-text">a hand?</span></h2></div>
      </div>
      <div className="engage">
        {engagements.map((e, i) => <Link key={e.title} href={`/contact?service=${encodeURIComponent(e.service)}`} className="card engage-card reveal" style={{ ["--d" as string]: i }}>
          <span className="tag">{e.tag}</span><h3>{e.title}</h3><p>{e.detail}</p>
          <span className="arrow" aria-hidden="true"><ArrowRight size={20}/></span>
        </Link>)}
      </div>
    </div>
  </section>;
}
