export type NavItem = {
  href: string;
  label: string;
};

export const nav: readonly NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/work", label: "Projects" },
  { href: "/studio", label: "Company" },
];

export const contactPath = "/contact";
