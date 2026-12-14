export type ServiceLogoId =
  | "websites"
  | "nextjs"
  | "shopify"
  | "wordpress"
  | "crm"
  | "erp"
  | "mobile"
  | "uiux"
  | "seo"
  | "graphics"
  | "motion"
  | "marketing";

export interface ServiceNodeItem {
  id: ServiceLogoId;
  name: string;
  tagline: string;
  branchIndex: number; // 0..5 traces
  delayMs: number;
  pulseDurationSec: number;
  flashDelaySec: number;
  desktopPos: { left: string; top: string };
  mobilePos: { left: string; top: string };
}

export const SERVICES_HUB_COPY = {
  heading: "All ten core services connected in one hub",
  description:
    "From custom websites, WordPress and Shopify stores to CRM, ERP, mobile apps, SEO, graphic design, digital marketing and animated videos — Techno Dorbit brings every capability together.",
  ctaLabel: "Start a Project",
} as const;

export const DESKTOP_TRACES = [
  {
    id: "d-0",
    d: "M165 0C243.9 0.0 262.3 49.4 330 90C381.3 120.8 388.1 170.0 448 170",
    grad: { x1: 165, y1: 0, x2: 448, y2: 0 },
    delayMs: 0,
    pulseDurationSec: 4.4,
    pulseDelaySec: 1.5,
  },
  {
    id: "d-1",
    d: "M0 190C69.3 190.0 95.7 190.0 165 190C283.9 190.0 329.1 190.0 448 190",
    grad: { x1: 0, y1: 0, x2: 448, y2: 0 },
    delayMs: 110,
    pulseDurationSec: 5.1,
    pulseDelaySec: 2.3,
  },
  {
    id: "d-2",
    d: "M165 380C243.9 380.0 262.3 330.6 330 290C381.3 259.2 388.1 210.0 448 210",
    grad: { x1: 165, y1: 0, x2: 448, y2: 0 },
    delayMs: 220,
    pulseDurationSec: 5.8,
    pulseDelaySec: 3.1,
  },
  {
    id: "d-3",
    d: "M835 0C756.1 0.0 737.7 49.4 670 90C618.7 120.8 611.9 170.0 552 170",
    grad: { x1: 835, y1: 0, x2: 552, y2: 0 },
    delayMs: 330,
    pulseDurationSec: 4.4,
    pulseDelaySec: 3.9,
  },
  {
    id: "d-4",
    d: "M1000 190C930.7 190.0 904.3 190.0 835 190C716.1 190.0 670.9 190.0 552 190",
    grad: { x1: 1000, y1: 0, x2: 552, y2: 0 },
    delayMs: 440,
    pulseDurationSec: 5.1,
    pulseDelaySec: 4.7,
  },
  {
    id: "d-5",
    d: "M835 380C756.1 380.0 737.7 330.6 670 290C618.7 259.2 611.9 210.0 552 210",
    grad: { x1: 835, y1: 0, x2: 552, y2: 0 },
    delayMs: 550,
    pulseDurationSec: 5.8,
    pulseDelaySec: 5.5,
  },
] as const;

export const MOBILE_TRACES = [
  {
    id: "m-0",
    d: "M24 96C24.0 141.1 49.9 152.7 72 192C88.6 221.7 116.0 226.0 116 260",
    grad: { x1: 24, y1: 96, x2: 24, y2: 260 },
    delayMs: 0,
    pulseDurationSec: 4.4,
    pulseDelaySec: 1.5,
  },
  {
    id: "m-1",
    d: "M132 0C132.0 40.3 132.0 55.7 132 96C132.0 164.9 132.0 191.1 132 260",
    grad: { x1: 132, y1: 0, x2: 132, y2: 260 },
    delayMs: 110,
    pulseDurationSec: 5.1,
    pulseDelaySec: 2.3,
  },
  {
    id: "m-2",
    d: "M240 96C240.0 141.1 214.1 152.7 192 192C175.4 221.7 148.0 226.0 148 260",
    grad: { x1: 240, y1: 96, x2: 240, y2: 260 },
    delayMs: 220,
    pulseDurationSec: 5.8,
    pulseDelaySec: 3.1,
  },
  {
    id: "m-3",
    d: "M24 512C24.0 466.9 49.9 455.3 72 416C88.6 386.3 116.0 382.0 116 348",
    grad: { x1: 24, y1: 512, x2: 24, y2: 348 },
    delayMs: 330,
    pulseDurationSec: 4.4,
    pulseDelaySec: 3.9,
  },
  {
    id: "m-4",
    d: "M132 608C132.0 567.7 132.0 552.3 132 512C132.0 443.1 132.0 416.9 132 348",
    grad: { x1: 132, y1: 608, x2: 132, y2: 348 },
    delayMs: 440,
    pulseDurationSec: 5.1,
    pulseDelaySec: 4.7,
  },
  {
    id: "m-5",
    d: "M240 512C240.0 466.9 214.1 455.3 192 416C175.4 386.3 148.0 382.0 148 348",
    grad: { x1: 240, y1: 512, x2: 240, y2: 348 },
    delayMs: 550,
    pulseDurationSec: 5.8,
    pulseDelaySec: 5.5,
  },
] as const;

export const DESKTOP_HUB_PINS = [
  { left: "44.8%", top: "44.7368%", pulseDurationSec: 4.4, flashDelaySec: 3.87 },
  { left: "44.8%", top: "50%", pulseDurationSec: 5.1, flashDelaySec: 5.05 },
  { left: "44.8%", top: "55.2632%", pulseDurationSec: 5.8, flashDelaySec: 6.22 },
  { left: "55.2%", top: "44.7368%", pulseDurationSec: 4.4, flashDelaySec: 6.27 },
  { left: "55.2%", top: "50%", pulseDurationSec: 5.1, flashDelaySec: 7.45 },
  { left: "55.2%", top: "55.2632%", pulseDurationSec: 5.8, flashDelaySec: 8.62 },
] as const;

export const MOBILE_HUB_PINS = [
  { left: "43.9394%", top: "42.7632%", pulseDurationSec: 4.4, flashDelaySec: 3.87 },
  { left: "50%", top: "42.7632%", pulseDurationSec: 5.1, flashDelaySec: 5.05 },
  { left: "56.0606%", top: "42.7632%", pulseDurationSec: 5.8, flashDelaySec: 6.22 },
  { left: "43.9394%", top: "57.2368%", pulseDurationSec: 4.4, flashDelaySec: 6.27 },
  { left: "50%", top: "57.2368%", pulseDurationSec: 5.1, flashDelaySec: 7.45 },
  { left: "56.0606%", top: "57.2368%", pulseDurationSec: 5.8, flashDelaySec: 8.62 },
] as const;

export const SERVICE_NODES: ServiceNodeItem[] = [
  {
    id: "websites",
    name: "Custom Websites",
    tagline: "Custom-coded business websites & responsive web applications",
    branchIndex: 0,
    delayMs: 0,
    pulseDurationSec: 4.4,
    flashDelaySec: 1.5,
    desktopPos: { left: "16.5%", top: "0%" },
    mobilePos: { left: "9.0909%", top: "15.7895%" },
  },
  {
    id: "nextjs",
    name: "Web Applications",
    tagline: "Fast, scalable interactive web platforms tailored to your goals",
    branchIndex: 0,
    delayMs: 60,
    pulseDurationSec: 4.4,
    flashDelaySec: 2.84,
    desktopPos: { left: "33%", top: "23.6842%" },
    mobilePos: { left: "27.2727%", top: "31.5789%" },
  },
  {
    id: "shopify",
    name: "Shopify Development",
    tagline: "Complete Shopify stores, eCommerce setups & theme customization",
    branchIndex: 1,
    delayMs: 120,
    pulseDurationSec: 5.1,
    flashDelaySec: 2.3,
    desktopPos: { left: "0%", top: "50%" },
    mobilePos: { left: "50%", top: "0%" },
  },
  {
    id: "wordpress",
    name: "WordPress Development",
    tagline: "Corporate WordPress websites, landing pages & custom solutions",
    branchIndex: 1,
    delayMs: 180,
    pulseDurationSec: 5.1,
    flashDelaySec: 3.31,
    desktopPos: { left: "16.5%", top: "50%" },
    mobilePos: { left: "50%", top: "15.7895%" },
  },
  {
    id: "crm",
    name: "CRM Development",
    tagline: "Custom customer management, sales & lead workflow systems",
    branchIndex: 2,
    delayMs: 240,
    pulseDurationSec: 5.8,
    flashDelaySec: 3.1,
    desktopPos: { left: "16.5%", top: "100%" },
    mobilePos: { left: "90.9091%", top: "15.7895%" },
  },
  {
    id: "erp",
    name: "ERP Development",
    tagline: "Business process automation, inventory & integrated ERP software",
    branchIndex: 2,
    delayMs: 300,
    pulseDurationSec: 5.8,
    flashDelaySec: 4.28,
    desktopPos: { left: "33%", top: "76.3158%" },
    mobilePos: { left: "72.7273%", top: "31.5789%" },
  },
  {
    id: "mobile",
    name: "Application Development",
    tagline: "Custom mobile and business apps built cleanly for real scale",
    branchIndex: 3,
    delayMs: 360,
    pulseDurationSec: 4.4,
    flashDelaySec: 3.9,
    desktopPos: { left: "83.5%", top: "0%" },
    mobilePos: { left: "9.0909%", top: "84.2105%" },
  },
  {
    id: "uiux",
    name: "Brand Identity & UI",
    tagline: "Clean user journeys, responsive layouts & unified brand systems",
    branchIndex: 3,
    delayMs: 420,
    pulseDurationSec: 4.4,
    flashDelaySec: 5.24,
    desktopPos: { left: "67%", top: "23.6842%" },
    mobilePos: { left: "27.2727%", top: "68.4211%" },
  },
  {
    id: "seo",
    name: "SEO Services",
    tagline: "On-page, off-page & technical SEO to grow search visibility",
    branchIndex: 4,
    delayMs: 480,
    pulseDurationSec: 5.1,
    flashDelaySec: 4.7,
    desktopPos: { left: "100%", top: "50%" },
    mobilePos: { left: "50%", top: "100%" },
  },
  {
    id: "graphics",
    name: "Graphic Design",
    tagline: "Custom logos, brochures, pamphlets, flyers & social creatives",
    branchIndex: 4,
    delayMs: 540,
    pulseDurationSec: 5.1,
    flashDelaySec: 5.71,
    desktopPos: { left: "83.5%", top: "50%" },
    mobilePos: { left: "50%", top: "84.2105%" },
  },
  {
    id: "motion",
    name: "Animated Videos",
    tagline: "2D animated explainers, promotional reels & motion graphics",
    branchIndex: 5,
    delayMs: 600,
    pulseDurationSec: 5.8,
    flashDelaySec: 5.5,
    desktopPos: { left: "83.5%", top: "100%" },
    mobilePos: { left: "90.9091%", top: "84.2105%" },
  },
  {
    id: "marketing",
    name: "Digital Marketing",
    tagline: "Social media promotion, Google Ads & Meta Ads for lead growth",
    branchIndex: 5,
    delayMs: 660,
    pulseDurationSec: 5.8,
    flashDelaySec: 6.68,
    desktopPos: { left: "67%", top: "76.3158%" },
    mobilePos: { left: "72.7273%", top: "68.4211%" },
  },
];
