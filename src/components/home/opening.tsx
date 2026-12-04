import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { TechnologyIcon } from "./technology-icon";

export function Opening() {
  return <>
    <section className="company-opening">
      <Image src="/editorial/workshop.webp" fill priority sizes="100vw" alt="" />
      <div className="wrap opening-content">
        <p className="eyeline">Software development &amp; IT consulting</p>
        <h1>Web, mobile and AI solutions for your business.</h1>
        <p>Launch a customer platform, bring your service to mobile, or automate a manual workflow. Our designers and engineers take it from the first brief through deployment.</p>
        <div className="actions">
          <Link className="button" href="/contact">Discuss your requirements <ArrowRight size={17}/></Link>
          <Link className="outline-button" href="/services">Explore services</Link>
        </div>
      </div>
    </section>
    <div className="tech-strip"><div className="wrap tech-inner"><span className="tech-title">Technologies we use</span>{["React","Node.js","Flutter","Next.js","Python","AI / ML"].map(name => <span key={name}><TechnologyIcon name={name}/>{name}</span>)}</div></div>
  </>;
}
