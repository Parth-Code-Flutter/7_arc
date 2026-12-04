"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { showcase } from "@/config/showcase";

export function SelectedWork({ full = false }: { full?: boolean }) {
  const [filter, setFilter] = useState("All");
  const Heading = full ? "h1" : "h2";
  const projects = full ? showcase.filter(project => filter === "All" || project.category === filter) : showcase.slice(0, 3);
  return <section className="work section wrap">
    <div className="section-head"><div><p className="eyeline">Project library</p><Heading>Explore real software projects</Heading></div>{!full && <Link className="text-link" href="/work">All projects <ArrowRight size={18}/></Link>}</div>
    <p className="intro">Explore independent software projects across our disciplines. Product images and software are credited to their original teams.</p>
    {full && <div className="filters" role="group" aria-label="Project category">{["All", ...showcase.map(p => p.category)].map(category => <button type="button" key={category} aria-pressed={filter === category} onClick={() => setFilter(category)}>{category}</button>)}</div>}
    <div className="projects-grid">{projects.map(project => <article key={project.slug}>
      <a className="project-card" href={project.source}>
        <div className={`project-image image-${project.slug}`}><Image src={`/editorial/${project.slug}.webp`} width={800} height={480} alt={project.alt}/></div>
        <div className="project-meta"><span>{project.category}</span><span>By {project.credit}</span></div>
        <h3>{project.name}<ArrowUpRight size={23}/></h3>
        <p>{project.description}</p>
      </a>
    </article>)}</div>
  </section>;
}
