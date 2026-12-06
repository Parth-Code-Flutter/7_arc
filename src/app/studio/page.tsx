import type { Metadata } from "next";
import Image from "next/image";
import { MapPin } from "lucide-react";
import { PageHero } from "@/components/page/page-hero";
import { Why } from "@/components/home/why";
import { Process } from "@/components/home/process";
import { TechStack } from "@/components/home/tech-stack";
import { Faq } from "@/components/home/faq";
import { Cta } from "@/components/home/cta";
import { site } from "@/config/site";

export const metadata: Metadata = { title: "Company", description: `Meet ${site.brand}, a software engineering company in ${site.city}, India.` };

export default function StudioPage() {
  return <main id="content">
    <PageHero eyebrow={`About 7ARC · ${site.city}, India`} title={<>Engineers who build like <span className="gradient-text">owners.</span></>}>
      <p>{site.brand} brings strategy, design, engineering, and delivery into one conversation, so you can review the scope, try the software as it takes shape, and own the code at launch.</p>
    </PageHero>
    <section className="section" style={{ paddingTop: 0 }}>
      <div className="container about-grid">
        <figure className="about-photo reveal"><Image src="/editorial/workshop.webp" fill sizes="(max-width: 860px) 100vw, 50vw" alt="A software team collaborating on code at laptops"/>
          <figcaption><MapPin size={18}/> {site.city}, {site.region}</figcaption></figure>
        <div className="card about-copy reveal" style={{ ["--d" as string]: 1 }}>
          <span className="eyebrow">Our story</span>
          <h2 className="h2" style={{ fontSize: "clamp(28px,3vw,40px)" }}>Built in {site.city}. Working with businesses everywhere.</h2>
          <p>We started {site.brand} to give growing companies the kind of engineering partner usually reserved for large enterprises: senior people, clear communication, and software that holds up in production.</p>
          <p>Today we design and build web platforms, Flutter apps, cloud systems, and AI tools for startups, SMEs, and product teams.</p>
        </div>
      </div>
    </section>
    <Why />
    <Process />
    <TechStack />
    <Faq />
    <Cta />
  </main>;
}
