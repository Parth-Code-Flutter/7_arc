"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { nav } from "@/config/nav";
import { services } from "@/config/services";

const menuLinks = [...nav.filter(link => link.href !== "/"), { href: "/studio#delivery", label: "How we work" }];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const disclosure = useRef<HTMLDivElement>(null);

  function close() {
    setExpanded(false);
    setOpen(false);
  }

  useEffect(() => {
    if (!expanded) return;
    function dismiss(event: PointerEvent) {
      if (!disclosure.current?.contains(event.target as Node)) setExpanded(false);
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [expanded]);

  return <header className="company-header" onKeyDown={event => {
    if (event.key !== "Escape") return;
    if (expanded) {
      setExpanded(false);
      trigger.current?.focus();
    } else if (open) {
      close();
      toggle.current?.focus();
    }
  }}>
    <div className="wrap company-bar">
      <Link className="wordmark" href="/" aria-label="7ARC Labs home" onClick={close}><i aria-hidden="true">7</i>7ARC<span>Labs</span></Link>
      <button ref={toggle} className="nav-toggle" aria-controls="company-menu" aria-expanded={open} onClick={() => open ? close() : setOpen(true)}>{open ? <X size={19}/> : <Menu size={19}/>} Menu</button>
      <nav id="company-menu" data-open={open} aria-label="Primary navigation">
        {menuLinks.map(link => link.href === "/services" ?
          <div key={link.href} ref={disclosure} className="service-disclosure"
            onPointerEnter={event => { if (event.pointerType === "mouse" && window.matchMedia("(min-width:761px)").matches) setExpanded(true); }}
            onPointerLeave={event => { if (event.pointerType === "mouse" && !disclosure.current?.contains(document.activeElement)) setExpanded(false); }}
            onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setExpanded(false); }}>
            <button ref={trigger} className="services-trigger" aria-expanded={expanded} aria-controls="services-list"
              onClick={event => {
                if (event.detail && window.matchMedia("(hover:hover) and (min-width:761px)").matches) setExpanded(true);
                else setExpanded(value => !value);
              }}>Services <ChevronDown size={15}/></button>
            <div id="services-list" className="services-flyout" hidden={!expanded}>
              <div className="service-options">{services.map(({id, name, Icon, summary}) =>
                <Link key={id} href={`/services#${id}`} onClick={close}>
                  <Icon size={20} aria-hidden="true"/>
                  <span><strong>{name}</strong><small>{summary}</small></span>
                </Link>
              )}</div>
              <Link className="catalog-link" href="/services" onClick={close}>View all services <ArrowRight size={15}/></Link>
            </div>
          </div> :
          <Link key={link.href} onClick={close} href={link.href} aria-current={pathname === link.href ? "page" : undefined}>{link.label}</Link>)}
        <Link href="/contact" onClick={close} className="button" aria-current={pathname === "/contact" ? "page" : undefined}>Contact us <ArrowRight size={15}/></Link>
      </nav>
    </div>
  </header>;
}
