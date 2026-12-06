import { marquee } from "@/config/site";
import { TechnologyIcon } from "./technology-icon";

export function Marquee() {
  const items = [...marquee, ...marquee];
  return <div className="marquee" aria-label="Technologies we work with">
    <span className="marquee-label">Our stack</span>
    <div className="marquee-viewport"><div className="marquee-track">
      {items.map((name, i) => <span key={i} aria-hidden={i >= marquee.length || undefined}><TechnologyIcon name={name}/>{name}</span>)}
    </div></div>
  </div>;
}
