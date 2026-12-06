"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { showcase } from "@/config/showcase";

export function WorkGrid({ full = false }: { full?: boolean }) {
  const [filter, setFilter] = useState("All");
  const categories = ["All", ...new Set(showcase.map(p => p.category))];
  const items = full ? showcase.filter(p => filter === "All" || p.category === filter) : showcase.slice(0, 3);
  return <>
    {full && <div className="filters" role="group" aria-label="Filter by category">
      {categories.map(c => <button key={c} type="button" aria-pressed={filter === c} onClick={() => setFilter(c)}>{c}</button>)}
    </div>}
    <div className="work-grid">
      {items.map((p, i) => <a key={p.slug} href={p.source} target="_blank" rel="noreferrer" className={`card work-card${full ? "" : " reveal"}`} style={{ ["--d" as string]: i }}>
        <div className="work-shot"><Image src={`/editorial/${p.slug}.webp`} width={800} height={480} alt={p.alt}/></div>
        <div className="work-meta"><span>{p.category}</span><span>By {p.credit}</span></div>
        <h3>{p.name}<ArrowUpRight size={22}/></h3>
        <p>{p.description}</p>
      </a>)}
    </div>
    {!full && <div style={{ marginTop: 36, display: "flex", justifyContent: "center" }}><Link href="/work" className="btn btn-ghost">View all projects <ArrowRight size={17}/></Link></div>}
    <p className="work-note">Showcased projects are open-source products credited to their original teams, shown as examples of the kind of software we build.</p>
  </>;
}
