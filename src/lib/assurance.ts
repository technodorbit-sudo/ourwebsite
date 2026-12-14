export type AssuranceIconId = "ownership" | "security" | "access" | "docs";

export interface AssurancePillar {
  id: string;
  icon: AssuranceIconId;
  title: string;
  description: string;
}

export const ASSURANCE_COPY = {
  heading: "Why businesses choose Techno Dorbit",
  description:
    "Serving Indian and international companies with clear communication, honest workflows and one reliable partner for technology, design and online growth.",
} as const;

export const ASSURANCE_PILLARS: AssurancePillar[] = [
  {
    id: "source-ownership",
    icon: "ownership",
    title: "Complete asset ownership",
    description:
      "Every custom website, app, WordPress or Shopify store, CRM system, logo and video file stays completely under your brand ownership.",
  },
  {
    id: "security-built-in",
    icon: "security",
    title: "Clean, reliable engineering",
    description:
      "Mobile responsiveness, HTTPS security, structured databases and thorough testing ensure dependable daily business performance.",
  },
  {
    id: "role-based-access",
    icon: "access",
    title: "Clear, jargon-free process",
    description:
      "We explain technology in plain business terms and share milestone previews so your team always stays informed and confident.",
  },
  {
    id: "clean-docs-support",
    icon: "docs",
    title: "End-to-end growth support",
    description:
      "Beyond launch, we stay ready with SEO optimization, Google & Meta Ads management, branding updates and application scaling.",
  },
];
