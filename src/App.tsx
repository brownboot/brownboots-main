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
import KitchenRemodeling from "./pages/services/KitchenRemodeling";
import BathroomRemodeling from "./pages/services/BathroomRemodeling";
import BasementRemodeling from "./pages/services/BasementRemodeling";
import TrimCarpentry from "./pages/services/TrimCarpentry";
import WaterDamageRestoration from "./pages/services/WaterDamageRestoration";
import TileInstallation from "./pages/services/TileInstallation";
import FlooringInstallation from "./pages/services/FlooringInstallation";
import HandymanServices from "./pages/services/HandymanServices";
import DrywallRepair from "./pages/services/DrywallRepair";
import ServicesPage from "./pages/ServicesPage";
import LocationsPage from "./pages/LocationsPage";
import ContactPage from "./pages/ContactPage";
import AboutPage from "./pages/AboutPage";
import ProcessPage from "./pages/ProcessPage";
import PartnershipsPage from "./pages/PartnershipsPage";
import ReferralsPage from "./pages/ReferralsPage";
import Manor from "./pages/locations/Manor";
import Irwin from "./pages/locations/Irwin";
import Greensburg from "./pages/locations/Greensburg";
import Murrysville from "./pages/locations/Murrysville";
import Export from "./pages/locations/Export";
import Jeannette from "./pages/locations/Jeannette";
import NorthHuntingdon from "./pages/locations/NorthHuntingdon";
import GalleryPage from "./pages/GalleryPage";
import QuotePage from "./pages/QuotePage";
import NotFoundPage from "./pages/NotFoundPage";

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

export function AppShell() {
  const { pathname } = useLocation();
  const normalizedPath = pathname.replace(/\/$/, "") || "/";
  const padForContactBar = normalizedPath !== "/quote";

  return (
    <div className={`font-sans text-slate-900 bg-white selection:bg-primary/20 selection:text-primary ${padForContactBar ? "pb-48 md:pb-0" : ""}`}>
      <Navbar />
      <main>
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
          <Route path="/services/kitchen-remodeling" element={<KitchenRemodeling />} />
          <Route path="/services/bathroom-remodeling" element={<BathroomRemodeling />} />
          <Route path="/services/basement-remodeling" element={<BasementRemodeling />} />
          <Route path="/services/trim-carpentry" element={<TrimCarpentry />} />
          <Route path="/services/water-damage-restoration" element={<WaterDamageRestoration />} />
          <Route path="/services/windows-doors" element={<Navigate to="/services" replace />} />
          <Route path="/services/tile-installation" element={<TileInstallation />} />
          <Route path="/services/flooring-installation" element={<FlooringInstallation />} />
          <Route path="/services/handyman-services" element={<HandymanServices />} />
          <Route path="/services/drywall-repair" element={<DrywallRepair />} />
          <Route path="/services/drywall" element={<Navigate to="/services/drywall-repair" replace />} />

          <Route path="/locations/manor" element={<Manor />} />
          <Route path="/locations/irwin" element={<Irwin />} />
          <Route path="/locations/greensburg" element={<Greensburg />} />
          <Route path="/locations/murrysville" element={<Murrysville />} />
          <Route path="/locations/export" element={<Export />} />
          <Route path="/locations/jeannette" element={<Jeannette />} />
          <Route path="/locations/north-huntingdon" element={<NorthHuntingdon />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
      <MobileContactBar />
      <GoogleAdsTracking />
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
