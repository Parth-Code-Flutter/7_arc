import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/page/page-hero";
import { Inquiry } from "@/components/page/inquiry";
import { services } from "@/config/services";
import { site } from "@/config/site";

export const metadata: Metadata = { title: "Contact", description: "Tell 7ARC Labs about your software project." };

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ service?: string | string[] }> }) {
  const { service } = await searchParams;
  const options = services.map(s => s.name);
  const selected = typeof service === "string" && options.includes(service) ? service : "";
  const cards = [
    { Icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
    { Icon: Phone, label: "Phone", value: site.phoneDisplay, href: `tel:${site.phoneHref}` },
    { Icon: MapPin, label: "Office", value: site.address },
  ];
  return <main id="content">
    <PageHero eyebrow="Contact" title={<>Let’s build <span className="gradient-text">something great.</span></>}>
      <p>Tell us what you need, who it’s for, and when you need it. A short brief is enough to start.</p>
    </PageHero>
    <section className="section" style={{ paddingTop: 0 }}>
      <div className="container contact-grid">
        <div className="reveal">
          <div className="contact-cards">{cards.map(({ Icon, label, value, href }) => {
            const body = <><span className="icon-tile"><Icon size={20}/></span><span><small>{label}</small><strong>{value}</strong></span></>;
            return href ? <a key={label} href={href} className="card contact-card">{body}</a> : <div key={label} className="card contact-card">{body}</div>;
          })}</div>
          <h3 style={{ marginTop: 40, fontSize: 20 }}>What happens next</h3>
          <ol className="next-steps">
            <li><b>1</b><span>We read your brief and reply with any questions.</span></li>
            <li><b>2</b><span>A short call to understand your goals and constraints.</span></li>
            <li><b>3</b><span>You receive a written scope, timeline, and fixed quote.</span></li>
          </ol>
        </div>
        <div className="reveal" style={{ ["--d" as string]: 1 }}><Inquiry key={selected} initialService={selected} options={options}/></div>
      </div>
    </section>
  </main>;
}
