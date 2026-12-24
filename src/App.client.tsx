import { lazy, Suspense, type ComponentType, type LazyExoticComponent } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/sections/Hero";
import { Services } from "./components/sections/Services";
import { Gallery } from "./components/sections/Gallery";
import { Locations } from "./components/sections/Locations";
import { Contact } from "./components/sections/Contact";
import { Footer } from "./components/sections/Footer";
import { MobileContactBar } from "./components/MobileContactBar";
import { GoogleAdsTracking } from "./components/GoogleAdsTracking";
import ScrollToTop from "./components/ScrollToTop";
import SEO from "./components/SEO";
import HomeBusinessSchema from "./components/seo/HomeBusinessSchema";
import { getLoadedPage } from "./routePreload";

const KitchenRemodeling = lazy(() => import("./pages/services/KitchenRemodeling"));
const BathroomRemodeling = lazy(() => import("./pages/services/BathroomRemodeling"));
const BasementRemodeling = lazy(() => import("./pages/services/BasementRemodeling"));
const TrimCarpentry = lazy(() => import("./pages/services/TrimCarpentry"));
const WaterDamageRestoration = lazy(() => import("./pages/services/WaterDamageRestoration"));
const TileInstallation = lazy(() => import("./pages/services/TileInstallation"));
const FlooringInstallation = lazy(() => import("./pages/services/FlooringInstallation"));
const HandymanServices = lazy(() => import("./pages/services/HandymanServices"));
const DrywallRepair = lazy(() => import("./pages/services/DrywallRepair"));
const ServicesPage = lazy(() => import("./pages/ServicesPage"));
const LocationsPage = lazy(() => import("./pages/LocationsPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const ProcessPage = lazy(() => import("./pages/ProcessPage"));
const PartnershipsPage = lazy(() => import("./pages/PartnershipsPage"));
const ReferralsPage = lazy(() => import("./pages/ReferralsPage"));
const Manor = lazy(() => import("./pages/locations/Manor"));
const Irwin = lazy(() => import("./pages/locations/Irwin"));
const Greensburg = lazy(() => import("./pages/locations/Greensburg"));
const Murrysville = lazy(() => import("./pages/locations/Murrysville"));
const Export = lazy(() => import("./pages/locations/Export"));
const Jeannette = lazy(() => import("./pages/locations/Jeannette"));
const NorthHuntingdon = lazy(() => import("./pages/locations/NorthHuntingdon"));
const GalleryPage = lazy(() => import("./pages/GalleryPage"));
const QuotePage = lazy(() => import("./pages/QuotePage"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));

function RoutePage({
  path,
  Lazy,
}: {
  path: string;
  Lazy: LazyExoticComponent<ComponentType>;
}) {
  const Loaded = getLoadedPage(path);
  if (Loaded) {
    return <Loaded />;
  }

  return (
    <Suspense fallback={null}>
      <Lazy />
    </Suspense>
  );
}

const MainLayout = () => (
  <>
    <SEO
      title="Bathroom, Kitchen & Flooring Remodeling in Manor, PA | BrownBoot"
      description="Owner-operated tile, bathroom, flooring, basement, and kitchen remodeling from Manor, PA. Residential work across Westmoreland County for local homes."
      keywords="Tile Installation Manor PA, Bathroom Remodeling Manor PA, Flooring Installation Manor PA, Basement Remodeling, Kitchen Remodeling Westmoreland County"
      canonical="https://www.brownbootrr.com/"
    />
    <HomeBusinessSchema />
    <Hero />
    <Services />
    <Gallery />
    <Locations />
    <Contact />
  </>
);

function ClientShell() {
  const { pathname } = useLocation();
  const normalizedPath = pathname.replace(/\/$/, "") || "/";
  const padForContactBar = normalizedPath !== "/quote";

  return (
    <div className={`font-sans text-slate-900 bg-white selection:bg-primary/20 selection:text-primary ${padForContactBar ? "pb-48 md:pb-0" : ""}`}>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<MainLayout />} />
          <Route path="/services" element={<RoutePage path="/services" Lazy={ServicesPage} />} />
          <Route path="/locations" element={<RoutePage path="/locations" Lazy={LocationsPage} />} />
          <Route path="/contact" element={<RoutePage path="/contact" Lazy={ContactPage} />} />
          <Route path="/about" element={<RoutePage path="/about" Lazy={AboutPage} />} />
          <Route path="/process" element={<RoutePage path="/process" Lazy={ProcessPage} />} />
          <Route path="/partnerships" element={<RoutePage path="/partnerships" Lazy={PartnershipsPage} />} />
          <Route path="/referrals" element={<RoutePage path="/referrals" Lazy={ReferralsPage} />} />
          <Route path="/gallery" element={<RoutePage path="/gallery" Lazy={GalleryPage} />} />
          <Route path="/quote" element={<RoutePage path="/quote" Lazy={QuotePage} />} />
          <Route path="/services/kitchen-remodeling" element={<RoutePage path="/services/kitchen-remodeling" Lazy={KitchenRemodeling} />} />
          <Route path="/services/bathroom-remodeling" element={<RoutePage path="/services/bathroom-remodeling" Lazy={BathroomRemodeling} />} />
          <Route path="/services/basement-remodeling" element={<RoutePage path="/services/basement-remodeling" Lazy={BasementRemodeling} />} />
          <Route path="/services/trim-carpentry" element={<RoutePage path="/services/trim-carpentry" Lazy={TrimCarpentry} />} />
          <Route path="/services/water-damage-restoration" element={<RoutePage path="/services/water-damage-restoration" Lazy={WaterDamageRestoration} />} />
          <Route path="/services/windows-doors" element={<Navigate to="/services" replace />} />
          <Route path="/services/tile-installation" element={<RoutePage path="/services/tile-installation" Lazy={TileInstallation} />} />
          <Route path="/services/flooring-installation" element={<RoutePage path="/services/flooring-installation" Lazy={FlooringInstallation} />} />
          <Route path="/services/handyman-services" element={<RoutePage path="/services/handyman-services" Lazy={HandymanServices} />} />
          <Route path="/services/drywall-repair" element={<RoutePage path="/services/drywall-repair" Lazy={DrywallRepair} />} />
          <Route path="/services/drywall" element={<Navigate to="/services/drywall-repair" replace />} />
          <Route path="/locations/manor" element={<RoutePage path="/locations/manor" Lazy={Manor} />} />
          <Route path="/locations/irwin" element={<RoutePage path="/locations/irwin" Lazy={Irwin} />} />
          <Route path="/locations/greensburg" element={<RoutePage path="/locations/greensburg" Lazy={Greensburg} />} />
          <Route path="/locations/murrysville" element={<RoutePage path="/locations/murrysville" Lazy={Murrysville} />} />
          <Route path="/locations/export" element={<RoutePage path="/locations/export" Lazy={Export} />} />
          <Route path="/locations/jeannette" element={<RoutePage path="/locations/jeannette" Lazy={Jeannette} />} />
          <Route path="/locations/north-huntingdon" element={<RoutePage path="/locations/north-huntingdon" Lazy={NorthHuntingdon} />} />
          <Route path="*" element={<RoutePage path="*" Lazy={NotFoundPage} />} />
        </Routes>
      </main>
      <Footer />
      <MobileContactBar />
      <GoogleAdsTracking />
    </div>
  );
}

export default function ClientApp() {
  return (
    <Router>
      <ScrollToTop />
      <ClientShell />
    </Router>
  );
}
