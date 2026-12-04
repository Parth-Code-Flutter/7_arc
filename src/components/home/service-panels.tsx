import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { services } from "@/config/services";
import { showcase } from "@/config/showcase";

export function ServicePanels({ full = false }: { full?: boolean }) {
  const Heading = full ? "h1" : "h2";
  const [featured, ...otherServices] = services;
  const example = showcase.find(project => project.slug === "actual")!;
  return <section className="capabilities section wrap">
    <div className="section-head">
      <div><p className="eyeline">Our services</p><Heading>Software design &amp; engineering</Heading></div>
      {!full && <Link className="text-link" href="/services">Explore all services <ArrowRight size={17}/></Link>}
    </div>
    <div className="capability-layout">
      <article className="capability-feature" id={full ? featured.id : undefined}>
        <div className="feature-copy">
          <h3>{featured.name}</h3><p>{featured.text}</p>
          <Link className="text-link" href={`/contact?service=${encodeURIComponent(featured.name)}`}>Discuss a web project <ArrowRight size={16}/></Link>
        </div>
        <figure><Image src="/editorial/actual.webp" width={1000} height={560} alt={example.alt}/>
          <figcaption><a href={example.source}>Product reference · {example.name} <ArrowUpRight size={13}/></a></figcaption>
        </figure>
      </article>
      <div className="capability-list">{otherServices.map(({id, Icon, name, summary, text, stack}) =>
        <details className="capability-row" key={id} id={full ? id : undefined} open={full || undefined}>
          <summary><Icon size={20}/><span><strong>{name}</strong><small>{summary}</small></span><Plus className="expand-icon" size={17}/></summary>
          <div className="capability-detail-body"><p>{text}</p><small>{stack}</small><Link className="text-link" href={`/contact?service=${encodeURIComponent(name)}`}>Discuss this service <ArrowRight size={15}/></Link></div>
        </details>
      )}</div>
    </div>
  </section>;
}
