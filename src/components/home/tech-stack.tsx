"use client";
import { useState } from "react";
import { ChevronRight } from "lucide-react";
import { stacks } from "@/config/site";
import { TechnologyIcon } from "./technology-icon";

type Category = keyof typeof stacks;

export function TechStack() {
  const [active, setActive] = useState<Category>("Frontend");
  return <section className="section">
    <div className="container">
      <div className="section-head">
        <div><span className="eyebrow reveal">Technology</span><h2 className="reveal">A modern stack, <span className="gradient-text">chosen for your product.</span></h2></div>
        <p className="lead reveal" style={{ maxWidth: "40ch" }}>We pick proven tools around your users, your team, and where you want to grow.</p>
      </div>
      <div className="stack reveal">
        <div className="stack-tabs" role="group" aria-label="Technology categories">
          {(Object.keys(stacks) as Category[]).map(c => <button key={c} type="button" aria-pressed={active === c} onClick={() => setActive(c)}>{c}<ChevronRight size={18}/></button>)}
        </div>
        <div className="stack-items" aria-live="polite">
          {stacks[active].map(item => <div key={`${active}-${item}`} className="stack-item"><TechnologyIcon name={item}/><strong>{item}</strong></div>)}
        </div>
      </div>
    </div>
  </section>;
}
