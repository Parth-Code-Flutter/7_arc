import Link from "next/link";
import { useId } from "react";

/** The 7ARC app icon, drawn to match src/app/icon.svg (see scripts/build-icons.mjs). */
export function LogoMark() {
  const id = useId();
  return <svg viewBox="0 0 512 512" aria-hidden="true">
    <defs>
      <linearGradient id={`${id}bg`} x1="0" y1="0" x2="0" y2="512" gradientUnits="userSpaceOnUse"><stop stopColor="#1c1c22"/><stop offset="1" stopColor="#09090b"/></linearGradient>
      <linearGradient id={`${id}bar`} x1="112" y1="120" x2="396" y2="196" gradientUnits="userSpaceOnUse"><stop stopColor="#ffe390"/><stop offset=".55" stopColor="#f5b324"/><stop offset="1" stopColor="#e48a0b"/></linearGradient>
      <linearGradient id={`${id}stem`} x1="330" y1="196" x2="170" y2="392" gradientUnits="userSpaceOnUse"><stop stopColor="#a95a07"/><stop offset=".28" stopColor="#e08a0c"/><stop offset="1" stopColor="#ffc94a"/></linearGradient>
    </defs>
    <rect width="512" height="512" rx="116" fill={`url(#${id}bg)`}/>
    <rect x="4" y="4" width="504" height="504" rx="112" fill="none" stroke="#fff" strokeOpacity=".08" strokeWidth="8"/>
    <path d="M150 120H396L354 196H112Z" fill={`url(#${id}bar)`}/>
    <path d="M268 196H354L234 392H148Z" fill={`url(#${id}stem)`}/>
  </svg>;
}

export function Logo({ onClick }: { onClick?: () => void }) {
  return <Link href="/" className="logo" aria-label="7ARC Labs home" onClick={onClick}>
    <LogoMark/><span>7ARC<small>Labs</small></span>
  </Link>;
}
