import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Logo } from "./logo";
import { nav, contactPath } from "@/config/nav";
import { services } from "@/config/services";
import { site } from "@/config/site";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return <footer className="footer">
    <div className="container">
      <div className="footer-top">
        <div className="footer-brand">
          <Logo/>
          <p>A software engineering company in {site.city} building web platforms, mobile apps, and AI systems for businesses everywhere.</p>
          <Link href={contactPath} className="btn btn-primary btn-sm">Start a project <ArrowUpRight size={16}/></Link>
        </div>
        <div><h4>Services</h4><ul>{services.slice(0, 5).map(s => <li key={s.id}><Link href={`/services#${s.id}`}>{s.name}</Link></li>)}</ul></div>
        <div><h4>Company</h4><ul>{nav.map(link => <li key={link.href}><Link href={link.href}>{link.label}</Link></li>)}<li><Link href={contactPath}>Contact</Link></li></ul></div>
        <div><h4>Get in touch</h4><ul>
          <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
          <li><a href={`tel:${site.phoneHref}`}>{site.phoneDisplay}</a></li>
          <li><span>{site.address}</span></li>
        </ul></div>
      </div>
      <div className="footer-base"><span>© {year} {site.legalName}. All rights reserved.</span><span>{site.city}, {site.region}, India</span></div>
    </div>
  </footer>;
}
