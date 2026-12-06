import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { services } from "@/config/services";
import { showcase } from "@/config/showcase";

export function ServicesBento() {
  const [featured, ...rest] = services;
  const example = showcase.find(p => p.slug === "actual")!;
  return <section className="section" id="services">
    <div className="container">
      <div className="section-head">
        <div><span className="eyebrow reveal">What we do</span><h2 className="reveal">Everything you need to <span className="gradient-text">ship great software.</span></h2></div>
        <Link href="/services" className="text-link reveal">All services <ArrowRight size={17}/></Link>
      </div>
      <div className="bento">
        <Link href={`/services#${featured.id}`} className="card service-card featured reveal">
          <span className="icon-tile"><featured.Icon size={24}/></span>
          <h3>{featured.name}</h3>
          <p>{featured.text}</p>
          <div className="chips">{featured.stack.map(s => <span key={s} className="chip">{s}</span>)}</div>
          <figure className="feature-shot"><Image src="/editorial/actual.webp" width={1000} height={541} alt={example.alt}/></figure>
          <span className="more">Explore service <ArrowUpRight size={16}/></span>
        </Link>
        {rest.map(({ id, name, summary, Icon, stack }, i) =>
          <Link key={id} href={`/services#${id}`} className={`card service-card reveal${i >= rest.length - 2 ? " wide" : ""}`} style={{ ["--d" as string]: i % 2 }}>
            <span className="icon-tile"><Icon size={22}/></span>
            <h3>{name}</h3>
            <p>{summary}</p>
            {i >= rest.length - 2 && <div className="chips">{stack.map(s => <span key={s} className="chip">{s}</span>)}</div>}
            <span className="more">Learn more <ArrowUpRight size={16}/></span>
          </Link>)}
      </div>
    </div>
  </section>;
}
