import type { ComponentType } from "react";

type PageModule = { default: ComponentType };

const routeImporters: Record<string, () => Promise<PageModule>> = {
  "/services": () => import("./pages/ServicesPage"),
  "/locations": () => import("./pages/LocationsPage"),
  "/contact": () => import("./pages/ContactPage"),
  "/about": () => import("./pages/AboutPage"),
  "/process": () => import("./pages/ProcessPage"),
  "/partnerships": () => import("./pages/PartnershipsPage"),
  "/referrals": () => import("./pages/ReferralsPage"),
  "/gallery": () => import("./pages/GalleryPage"),
  "/quote": () => import("./pages/QuotePage"),
  "/services/kitchen-remodeling": () => import("./pages/services/KitchenRemodeling"),
  "/services/bathroom-remodeling": () => import("./pages/services/BathroomRemodeling"),
  "/services/basement-remodeling": () => import("./pages/services/BasementRemodeling"),
  "/services/trim-carpentry": () => import("./pages/services/TrimCarpentry"),
  "/services/water-damage-restoration": () => import("./pages/services/WaterDamageRestoration"),
  "/services/tile-installation": () => import("./pages/services/TileInstallation"),
  "/services/flooring-installation": () => import("./pages/services/FlooringInstallation"),
  "/services/handyman-services": () => import("./pages/services/HandymanServices"),
  "/services/drywall-repair": () => import("./pages/services/DrywallRepair"),
  "/locations/manor": () => import("./pages/locations/Manor"),
  "/locations/irwin": () => import("./pages/locations/Irwin"),
  "/locations/greensburg": () => import("./pages/locations/Greensburg"),
  "/locations/murrysville": () => import("./pages/locations/Murrysville"),
  "/locations/export": () => import("./pages/locations/Export"),
  "/locations/jeannette": () => import("./pages/locations/Jeannette"),
  "/locations/north-huntingdon": () => import("./pages/locations/NorthHuntingdon"),
};

const loadedPages: Record<string, ComponentType> = {};

export function normalizePath(pathname: string) {
  return pathname.replace(/\/$/, "") || "/";
}

export function getLoadedPage(pathname: string) {
  return loadedPages[normalizePath(pathname)];
}

export async function preloadRoute(pathname: string) {
  const path = normalizePath(pathname);
  const importer = routeImporters[path];
  if (!importer) {
    return;
  }
  const mod = await importer();
  loadedPages[path] = mod.default;
}
