import type { Metadata } from "next";
import { Faq } from "@/components/home/faq";
import { method, site } from "@/config/site";

export const metadata: Metadata = { title: "Studio", description: "Meet the Bhilwara software studio and explore its delivery process." };

export default function StudioPage() {
  return <main id="content"><section className="studio-intro section wrap">
    <p className="eyeline">About 7ARC · {site.city}, India</p><h1>A software engineering partner in Bhilwara.</h1>
    <p className="intro">{site.brand} brings design, engineering, and delivery into the same conversation. You can review the scope, try the software as it takes shape, and take ownership of the code at launch.</p>
  </section><section id="delivery" className="services section"><div className="wrap"><p className="eyeline">Our process</p><h2>How we work.</h2>
    <ol className="process">{method.map(step => <li key={step.index}><h3>{step.index}</h3><p>{step.line}</p></li>)}</ol>
  </div></section><div className="section wrap"><Faq/></div></main>;
}
