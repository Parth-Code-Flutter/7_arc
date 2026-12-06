import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, BrainCircuit, Cloud, Globe, LifeBuoy, ReceiptText, Smartphone, Workflow } from "lucide-react";
import { LogoMark } from "@/components/logo";
import { site } from "@/config/site";

const expertise = [
  { label: "Web development", Icon: Globe },
  { label: "Mobile apps", Icon: Smartphone },
  { label: "AI solutions", Icon: BrainCircuit },
  { label: "Cloud & DevOps", Icon: Cloud },
];

const assurances = [
  { title: "End-to-end delivery", detail: "Design to deployment", Icon: Workflow },
  { title: "Transparent pricing", detail: "Fixed quote upfront", Icon: ReceiptText },
  { title: "Long-term support", detail: "Support after launch", Icon: LifeBuoy },
];

export function Hero() {
  return <section className="hero">
    <div className="hero-bg" aria-hidden="true"><span className="glow glow-a"/><span className="glow glow-b"/></div>
    <div className="container hero-grid">
      <div className="hero-copy">
        <span className="eyebrow rise">IT services &amp; software development</span>
        <h1 className="rise" style={{ ["--d" as string]: 1 }}>Digital solutions that <span className="gradient-text">grow your business.</span></h1>
        <p className="lead rise" style={{ ["--d" as string]: 2 }}>{site.brand} designs, develops, and supports custom websites, mobile apps, and AI-powered software for startups and growing companies.</p>
        <div className="hero-actions rise" style={{ ["--d" as string]: 3 }}>
          <Link href="/contact" className="btn btn-primary">Get a free consultation <ArrowRight size={18}/></Link>
          <Link href="/services" className="btn btn-ghost">Our services</Link>
        </div>
        <ul className="assurances rise" style={{ ["--d" as string]: 4 }}>
          {assurances.map(({ title, detail, Icon }) => <li key={title}>
            <span className="assurance-icon"><Icon size={18}/></span>
            <span><strong>{title}</strong><small>{detail}</small></span>
          </li>)}
        </ul>
      </div>

      <div className="hero-visual rise" style={{ ["--d" as string]: 2 }}>
        <figure className="hero-photo">
          <Image src="/editorial/workshop.webp" fill priority sizes="(max-width: 1080px) 100vw, 46vw" alt="A software team collaborating on code at laptops"/>
        </figure>
        <div className="hero-badge">
          <LogoMark/>
          <span><strong>{site.brand}</strong><small>{site.city}, India</small></span>
          <BadgeCheck size={18} className="hero-badge-check"/>
        </div>
        <div className="expertise-card">
          <span className="expertise-title">Our expertise</span>
          <ul>{expertise.map(({ label, Icon }) => <li key={label}><span className="expertise-icon"><Icon size={17}/></span>{label}</li>)}</ul>
        </div>
      </div>
    </div>
  </section>;
}
