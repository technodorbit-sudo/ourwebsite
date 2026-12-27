export interface NavLinkItem {
  id: string;
  label: string;
  href: string;
}

export const NAV_BRAND = {
  name: "Techno Dorbit",
  tagline: "Web, Apps, CRM, ERP & Marketing",
  logoSrc: "/logo.png",
  logoAlt: "Techno Dorbit logo — Website Development & Digital Solutions",
  href: "/",
} as const;

export const NAV_CTA = {
  label: "Start a Project",
  mobileLabel: "Start Project",
  href: "/contact",
} as const;

export const NAV_LINKS: NavLinkItem[] = [
  { id: "home", label: "Home", href: "/" },
  { id: "about", label: "About", href: "/about" },
  { id: "services", label: "Services", href: "/services" },
  { id: "industries", label: "Industries", href: "/industries" },
  { id: "projects", label: "Projects", href: "/projects" },
  { id: "blog", label: "Blog & Guides", href: "/blog" },
  { id: "contact", label: "Contact", href: "/contact" },
];
