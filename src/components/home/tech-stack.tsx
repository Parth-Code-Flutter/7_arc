"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { stacks } from "@/config/site";
import { TechnologyIcon } from "./technology-icon";

type Category = keyof typeof stacks;
const categories = Object.keys(stacks) as Category[];

export function TechStack() {
  const [active, setActive] = useState<Category>("Frontend");
  const current = stacks[active];
  return <section className="section">
    <div className="container">
      <div className="section-head">
        <div><span className="eyebrow reveal">Technology</span><h2 className="reveal">A modern stack, <span className="gradient-text">chosen for your product.</span></h2></div>
        <p className="lead reveal" style={{ maxWidth: "40ch" }}>We pick proven tools around your users, your team, and where you want to grow.</p>
      </div>
      <div className="stack reveal">
        <div className="stack-tabs" role="tablist" aria-label="Technology categories">
          {categories.map((c, i) => <button key={c} type="button" role="tab" id={`stack-tab-${i}`} aria-controls="stack-panel" aria-selected={active === c} tabIndex={active === c ? 0 : -1}
            onClick={() => setActive(c)}
            onKeyDown={e => {
              if (e.key !== "ArrowDown" && e.key !== "ArrowUp" && e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
              e.preventDefault();
              const step = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : -1;
              const next = (i + step + categories.length) % categories.length;
              setActive(categories[next]);
              document.getElementById(`stack-tab-${next}`)?.focus();
            }}>
            <span>{c}</span><small>{stacks[c].items.length}</small>
          </button>)}
        </div>
        <div className="stack-panel" id="stack-panel" role="tabpanel" aria-labelledby={`stack-tab-${categories.indexOf(active)}`}>
          <div className="stack-panel-head">
            <h3>{active}</h3>
            <p>{current.blurb}</p>
          </div>
          <ul className="stack-items" key={active}>
            {current.items.map(([name, note]) => <li key={name} className="stack-item">
              <span className="stack-icon"><TechnologyIcon name={name}/></span>
              <span><strong>{name}</strong><small>{note}</small></span>
            </li>)}
            <li><Link href="/contact" className="stack-item stack-more">
              <span className="stack-icon"><ArrowUpRight/></span>
              <span><strong>Something else?</strong><small>We’ll advise on the right stack</small></span>
            </Link></li>
          </ul>
        </div>
      </div>
    </div>
  </section>;
}
