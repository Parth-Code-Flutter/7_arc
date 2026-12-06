import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { PageHero } from "@/components/page/page-hero";
import { Process } from "@/components/home/process";
import { Engagements } from "@/components/home/engagements";
import { Cta } from "@/components/home/cta";
import { services } from "@/config/services";

export const metadata: Metadata = {
  title: "Services",
  description: "Full-stack development, mobile apps, AI, cloud and DevOps, UI/UX design, business integrations, and dedicated teams.",
};

export default function ServicesPage() {
  return <main id="content">
    <PageHero eyebrow="Services" title={<>Engineering for <span className="gradient-text">every stage</span> of your product.</>}>
      <p>From a first prototype to a platform serving thousands of users, we cover design, development, cloud, and AI with one accountable team.</p>
    </PageHero>
    <div className="container" style={{ paddingBottom: "clamp(40px,6vw,80px)" }}>
      {services.map(({ id, name, text, points, stack, Icon }, i) => <article key={id} id={id} className="service-detail reveal">
        <div className="service-detail-head">
          <span className="index">0{i + 1} / 0{services.length}</span>
          <span className="icon-tile"><Icon size={24}/></span>
          <h2>{name}</h2>
        </div>
        <div className="service-detail-body">
          <p>{text}</p>
          <ul className="checks">{points.map(p => <li key={p}><span className="tick"><Check size={13}/></span>{p}</li>)}</ul>
          <div className="chips">{stack.map(s => <span key={s} className="chip">{s}</span>)}</div>
          <Link className="text-link" href={`/contact?service=${encodeURIComponent(name)}`}>Discuss {name.toLowerCase()} <ArrowRight size={17}/></Link>
        </div>
      </article>)}
    </div>
    <Engagements />
    <Process />
    <Cta />
  </main>;
}
