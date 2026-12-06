import Link from "next/link";

export function LogoMark() {
  return <svg viewBox="0 0 40 40" aria-hidden="true">
    <defs><linearGradient id="logo-gold" x1="4" y1="6" x2="34" y2="36" gradientUnits="userSpaceOnUse"><stop stopColor="#ffe08a"/><stop offset=".45" stopColor="#f5b324"/><stop offset="1" stopColor="#c2700a"/></linearGradient></defs>
    <rect width="40" height="40" rx="11" fill="#16161b"/>
    <path d="M9 9h23l-3.5 6H9.6z" fill="url(#logo-gold)"/>
    <path d="M24.5 15H32L21 33h-7.5z" fill="url(#logo-gold)"/>
  </svg>;
}

export function Logo({ onClick }: { onClick?: () => void }) {
  return <Link href="/" className="logo" aria-label="7ARC Labs home" onClick={onClick}>
    <LogoMark/><span>7ARC<small>Labs</small></span>
  </Link>;
}
