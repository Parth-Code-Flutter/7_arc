import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { nav } from "@/config/nav";
import { site } from "@/config/site";

export function SiteFooter() {
  return <footer><div className="wrap">
    <div className="foot-top"><div><p className="eyeline">Work with us</p><h2>What are you building?</h2></div><Link href="/contact" className="button">Tell us about it <ArrowUpRight size={18}/></Link></div>
    <nav className="foot-nav" aria-label="Company pages">{nav.map(link => <Link key={link.href} href={link.href}>{link.label}</Link>)}<a href={`tel:${site.phoneHref}`}>{site.phoneDisplay}</a></nav>
    <div className="foot-base"><span>{site.legalName}</span><a href={`mailto:${site.email}`}>{site.email}</a><span>{site.city}, India</span></div>
  </div></footer>;
}
