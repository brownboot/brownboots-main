import { SITE_ORIGIN } from "./site";

export const BUSINESS_ID = `${SITE_ORIGIN}/#business`;
export const BUSINESS_NAME = "BrownBoot Repairs & Remodeling";
export const BUSINESS_IMAGE = `${SITE_ORIGIN}/logo-primary.webp`;
export const BUSINESS_URL = `${SITE_ORIGIN}/`;

export const BUSINESS_ADDRESS = {
  streetAddress: "115 McMahon Dr.",
  addressLocality: "Manor",
  addressRegion: "PA",
  postalCode: "15665",
  addressCountry: "US",
} as const;

export const TOWN_LINKS = [
  { name: "Manor", href: "/locations/manor" },
  { name: "Irwin", href: "/locations/irwin" },
  { name: "Greensburg", href: "/locations/greensburg" },
  { name: "Murrysville", href: "/locations/murrysville" },
  { name: "Export", href: "/locations/export" },
  { name: "Jeannette", href: "/locations/jeannette" },
  { name: "North Huntingdon", href: "/locations/north-huntingdon" },
] as const;

export const PRIORITY_SERVICES = [
  {
    href: "/services/tile-installation",
    name: "Tile installation",
    summary: "Showers, bathroom floors, kitchen backsplashes, and entry tile.",
  },
  {
    href: "/services/bathroom-remodeling",
    name: "Bathroom remodeling",
    summary: "Bath updates with tile, vanities, and fixtures planned around the room.",
  },
  {
    href: "/services/flooring-installation",
    name: "Flooring installation",
    summary: "Luxury vinyl, hardwood, and laminate with clean transitions and trim.",
  },
  {
    href: "/services/basement-remodeling",
    name: "Basement remodeling",
    summary: "Finished lower levels, offices, and living space below grade.",
  },
  {
    href: "/services/kitchen-remodeling",
    name: "Kitchen remodeling",
    summary: "Cabinetry, counters, layouts, and the finish work that ties a kitchen together.",
  },
  {
    href: "/services/trim-carpentry",
    name: "Interior carpentry and finish work",
    summary: "Trim, built-ins, and the details that finish a remodeled room.",
  },
  {
    href: "/services/handyman-services",
    name: "Select handyman services",
    summary: "Interior repairs and punch-list work that fits a residential remodel.",
  },
  {
    href: "/services/drywall-repair",
    name: "Drywall repair",
    summary: "Wall and ceiling patches, plus drywall replacement after leaks or everyday damage.",
  },
] as const;

export const RELATED_SERVICES: Record<string, { href: string; label: string }[]> = {
  "/services/kitchen-remodeling": [
    { href: "/services/bathroom-remodeling", label: "bathroom remodeling" },
    { href: "/services/tile-installation", label: "tile installation" },
    { href: "/services/flooring-installation", label: "flooring installation" },
    { href: "/services/trim-carpentry", label: "trim carpentry" },
  ],
  "/services/bathroom-remodeling": [
    { href: "/services/tile-installation", label: "tile installation" },
    { href: "/services/flooring-installation", label: "flooring installation" },
    { href: "/services/kitchen-remodeling", label: "kitchen remodeling" },
  ],
  "/services/basement-remodeling": [
    { href: "/services/flooring-installation", label: "flooring installation" },
    { href: "/services/trim-carpentry", label: "trim carpentry" },
    { href: "/services/bathroom-remodeling", label: "bathroom remodeling" },
  ],
  "/services/trim-carpentry": [
    { href: "/services/flooring-installation", label: "flooring installation" },
    { href: "/services/kitchen-remodeling", label: "kitchen remodeling" },
    { href: "/services/water-damage-restoration", label: "water damage restoration" },
  ],
  "/services/water-damage-restoration": [
    { href: "/services/flooring-installation", label: "flooring installation" },
    { href: "/services/tile-installation", label: "tile installation" },
    { href: "/services/basement-remodeling", label: "basement remodeling" },
    { href: "/services/handyman-services", label: "handyman services" },
    { href: "/services/drywall-repair", label: "drywall repair" },
  ],
  "/services/tile-installation": [
    { href: "/services/bathroom-remodeling", label: "bathroom remodeling" },
    { href: "/services/kitchen-remodeling", label: "kitchen remodeling" },
    { href: "/services/flooring-installation", label: "flooring installation" },
  ],
  "/services/flooring-installation": [
    { href: "/services/trim-carpentry", label: "trim carpentry" },
    { href: "/services/tile-installation", label: "tile installation" },
    { href: "/services/basement-remodeling", label: "basement remodeling" },
  ],
  "/services/handyman-services": [
    { href: "/services/trim-carpentry", label: "trim carpentry" },
    { href: "/services/flooring-installation", label: "flooring installation" },
    { href: "/services/tile-installation", label: "tile installation" },
    { href: "/services/drywall-repair", label: "drywall repair" },
  ],
  "/services/drywall-repair": [
    { href: "/services/handyman-services", label: "handyman services" },
    { href: "/services/water-damage-restoration", label: "water damage restoration" },
    { href: "/services/trim-carpentry", label: "trim carpentry" },
  ],
};

export const ROUTE_LABELS: Record<string, string> = {
  "/services": "Services",
  "/services/kitchen-remodeling": "Kitchen Remodeling",
  "/services/bathroom-remodeling": "Bathroom Remodeling",
  "/services/basement-remodeling": "Basement Remodeling",
  "/services/trim-carpentry": "Trim Carpentry",
  "/services/water-damage-restoration": "Water Damage Restoration",
  "/services/tile-installation": "Tile Installation",
  "/services/flooring-installation": "Flooring Installation",
  "/services/handyman-services": "Handyman Services",
  "/services/drywall-repair": "Drywall Repair",
  "/locations": "Service Areas",
  "/locations/manor": "Manor",
  "/locations/irwin": "Irwin",
  "/locations/greensburg": "Greensburg",
  "/locations/murrysville": "Murrysville",
  "/locations/export": "Export",
  "/locations/jeannette": "Jeannette",
  "/locations/north-huntingdon": "North Huntingdon",
  "/gallery": "Gallery",
  "/process": "Process",
  "/about": "About",
  "/partnerships": "Partnerships",
  "/referrals": "Referrals",
  "/contact": "Contact",
  "/quote": "Quote",
};
