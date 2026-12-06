"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Logo } from "./logo";
import { nav, contactPath } from "@/config/nav";
import { services } from "@/config/services";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const megaRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  function close() { setOpen(false); setMega(false); }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mega) return;
    const dismiss = (event: PointerEvent) => { if (!megaRef.current?.contains(event.target as Node)) setMega(false); };
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [mega]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const desktopHover = () => window.matchMedia("(hover: hover) and (min-width: 861px)").matches;

  return <header className="nav" data-scrolled={scrolled} data-open={open} onKeyDown={event => {
    if (event.key !== "Escape") return;
    if (mega) setMega(false); else if (open) { close(); toggleRef.current?.focus(); }
  }}>
    <div className="container nav-bar">
      <Logo onClick={close}/>
      <nav className="nav-links" id="site-menu" aria-label="Primary">
        {nav.map(link => link.href === "/services" ?
          <div key={link.href} className="mega-wrap" ref={megaRef}
            onPointerEnter={e => { if (e.pointerType === "mouse" && desktopHover()) setMega(true); }}
            onPointerLeave={e => { if (e.pointerType === "mouse" && desktopHover()) setMega(false); }}
            onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setMega(false); }}>
            <button type="button" className="nav-trigger" aria-expanded={mega} aria-controls="services-menu" onClick={() => setMega(v => !v)}>
              Services <ChevronDown size={16}/>
            </button>
            <div id="services-menu" className="mega" hidden={!mega}>
              {services.map(({ id, name, summary, Icon }) => <Link key={id} href={`/services#${id}`} onClick={close}>
                <span className="mega-icon"><Icon size={19}/></span><span><strong>{name}</strong><small>{summary}</small></span>
              </Link>)}
              <Link className="mega-all" href="/services" onClick={close}>Explore all services <ArrowRight size={16}/></Link>
            </div>
          </div> :
          <Link key={link.href} href={link.href} onClick={close} aria-current={pathname === link.href ? "page" : undefined}>{link.label}</Link>)}
        <Link href={contactPath} onClick={close} className="btn btn-primary btn-mobile">Start a project <ArrowRight size={16}/></Link>
      </nav>
      <div className="nav-cta">
        <Link href={contactPath} className="btn btn-primary btn-sm">Start a project <ArrowRight size={16}/></Link>
        <button ref={toggleRef} type="button" className="nav-toggle" aria-label={open ? "Close menu" : "Open menu"} aria-controls="site-menu" aria-expanded={open} onClick={() => open ? close() : setOpen(true)}>
          {open ? <X size={20}/> : <Menu size={20}/>}
        </button>
      </div>
    </div>
  </header>;
}
