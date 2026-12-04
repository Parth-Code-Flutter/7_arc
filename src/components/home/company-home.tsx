import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Opening } from "./opening";
import { SelectedWork } from "./selected-work";
import { ServicePanels } from "./service-panels";

const engagements = [
  { title: "Launch a new product", detail: "Define the first release, test the core journey with a prototype, and build a working product.", service: "Full-stack development" },
  { title: "Modernize an existing system", detail: "Review the code and integrations, map the dependencies, and replace the parts that slow your team down.", service: "Business integrations" },
  { title: "Extend your engineering team", detail: "Bring a designer or engineer into your backlog, repository, and release process.", service: "Dedicated team" },
];

export function CompanyHome() {
  return <>
    <Opening/>
    <ServicePanels/>
    <section className="engagement section"><div className="wrap engagement-layout">
      <div><p className="eyeline">Working with 7ARC</p><h2>Where do you need a hand?</h2><Link className="text-link" href="/studio#delivery">See our delivery process <ArrowRight size={17}/></Link></div>
      <div className="engagement-list">{engagements.map(item => <Link key={item.title} href={`/contact?service=${encodeURIComponent(item.service)}`}><div><h3>{item.title}</h3><p>{item.detail}</p></div><ArrowRight size={18}/></Link>)}</div>
    </div></section>
    <div id="projects"><SelectedWork/></div>
  </>;
}
