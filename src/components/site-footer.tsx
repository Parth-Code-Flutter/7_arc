import { site } from "@/config/site";

const links = [
  { href: "#services", label: "Services" },
  { href: "#work", label: "Work" },
  { href: "#method", label: "Process" },
];

export function SiteFooter() {
  return (
    <footer className="site-foot reveal">
      <p className="foot-close rise">
        One studio.
        <span>The whole build.</span>
      </p>
      <div className="foot-brand rise" style={{ ["--i" as string]: 1 }}>
        <p>
          <span>7</span>
          {site.brand}
        </p>
        <small>{site.legalName}</small>
      </div>
      <nav aria-label="Footer" className="rise" style={{ ["--i" as string]: 2 }}>
        {links.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>
      <div className="foot-contact rise" style={{ ["--i" as string]: 3 }}>
        <a href={`mailto:${site.email}`}>{site.email}</a>
        <a href={`tel:${site.phoneHref}`}>{site.phoneDisplay}</a>
        <p>{site.address}</p>
      </div>
      <p className="foot-base rise" style={{ ["--i" as string]: 4 }}>© {new Date().getFullYear()}</p>
    </footer>
  );
}
