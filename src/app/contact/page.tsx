import type { Metadata } from "next";
import { Inquiry } from "@/components/home/inquiry";
import { services } from "@/config/services";
import { site } from "@/config/site";

export const metadata: Metadata = { title: "Contact", description: "Discuss a software project with 7ARC Labs." };

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ service?: string | string[] }> }) {
  const { service } = await searchParams;
  const options = services.map(item => item.name);
  const selected = typeof service === "string" && options.includes(service) ? service : "";
  return <main id="content" className="contact section wrap"><div><p className="eyeline">Contact the studio</p>
    <h1>Tell us about<br/><em>your project.</em></h1><p className="intro">What needs to work better, who will use it, and when do you need it? A short brief is enough to start.</p>
    <address><a href={`mailto:${site.email}`}>{site.email}</a><a href={`tel:${site.phoneHref}`}>{site.phoneDisplay}</a><span>{site.address}</span></address>
  </div><Inquiry key={selected} initialService={selected} options={options}/></main>;
}
