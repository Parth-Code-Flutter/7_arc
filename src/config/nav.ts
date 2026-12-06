export type NavItem = { href: string; label: string };

export const nav: readonly NavItem[] = [
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/studio", label: "Company" },
  { href: "/studio#process", label: "Process" },
];

export const contactPath = "/contact";
