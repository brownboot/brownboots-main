import { lazy, Suspense } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/sections/Hero";
import { Services } from "./components/sections/Services";
import { Gallery } from "./components/sections/Gallery";
import { Locations } from "./components/sections/Locations";
import { Contact } from "./components/sections/Contact";
import { Footer } from "./components/sections/Footer";
import { MobileContactBar } from "./components/MobileContactBar";
import ScrollToTop from "./components/ScrollToTop";
import SEO from "./components/SEO";
import HomeBusinessSchema from "./components/seo/HomeBusinessSchema";

const KitchenRemodeling = lazy(() => import("./pages/services/KitchenRemodeling"));
const BathroomRemodeling = lazy(() => import("./pages/services/BathroomRemodeling"));
const BasementRemodeling = lazy(() => import("./pages/services/BasementRemodeling"));
const TrimCarpentry = lazy(() => import("./pages/services/TrimCarpentry"));
const WindowDoorInstallation = lazy(() => import("./pages/services/WindowDoorInstallation"));
const TileInstallation = lazy(() => import("./pages/services/TileInstallation"));
const FlooringInstallation = lazy(() => import("./pages/services/FlooringInstallation"));
const HandymanServices = lazy(() => import("./pages/services/HandymanServices"));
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
const InvestmentGuidePage = lazy(() => import("./pages/InvestmentGuidePage"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));

const MainLayout = () => (
  <>
    <SEO
      title="BrownBoot Repairs & Remodeling | Home Remodeling Irwin PA"
      description="Westmoreland County's trusted home repair and remodeling experts. Specializing in luxury kitchens, finished basements, and custom trim. Local, honest service."
      keywords="Home Remodeling Irwin PA, Kitchen Remodeling Greensburg, Basement Finishing Westmoreland County, Bathroom Renovations, Home Repair Manor PA"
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

export function AppShell() {
  const { pathname } = useLocation();
  const normalizedPath = pathname.replace(/\/$/, "") || "/";
  const padForContactBar = normalizedPath !== "/quote";

  return (
    <div className={`font-sans text-slate-900 bg-white selection:bg-primary/20 selection:text-primary ${padForContactBar ? "pb-24 md:pb-0" : ""}`}>
      <Navbar />
      <main>
        <Suspense fallback={<div className="min-h-screen bg-white" aria-hidden="true" />}>
          <Routes>
            <Route path="/" element={<MainLayout />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/locations" element={<LocationsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/process" element={<ProcessPage />} />
            <Route path="/partnerships" element={<PartnershipsPage />} />
            <Route path="/referrals" element={<ReferralsPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/quote" element={<QuotePage />} />
            <Route path="/investment-guide" element={<InvestmentGuidePage />} />
            <Route path="/services/kitchen-remodeling" element={<KitchenRemodeling />} />
            <Route path="/services/bathroom-remodeling" element={<BathroomRemodeling />} />
            <Route path="/services/basement-remodeling" element={<BasementRemodeling />} />
            <Route path="/services/trim-carpentry" element={<TrimCarpentry />} />
            <Route path="/services/windows-doors" element={<WindowDoorInstallation />} />
            <Route path="/services/tile-installation" element={<TileInstallation />} />
            <Route path="/services/flooring-installation" element={<FlooringInstallation />} />
            <Route path="/services/handyman-services" element={<HandymanServices />} />

            <Route path="/locations/manor" element={<Manor />} />
            <Route path="/locations/irwin" element={<Irwin />} />
            <Route path="/locations/greensburg" element={<Greensburg />} />
            <Route path="/locations/murrysville" element={<Murrysville />} />
            <Route path="/locations/export" element={<Export />} />
            <Route path="/locations/jeannette" element={<Jeannette />} />
            <Route path="/locations/north-huntingdon" element={<NorthHuntingdon />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <MobileContactBar />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <AppShell />
    </Router>
  );
}
