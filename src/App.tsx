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
import KitchenRemodeling from "./pages/services/KitchenRemodeling";
import BathroomRemodeling from "./pages/services/BathroomRemodeling";
import BasementRemodeling from "./pages/services/BasementRemodeling";
import TrimCarpentry from "./pages/services/TrimCarpentry";
import WindowDoorInstallation from "./pages/services/WindowDoorInstallation";
import TileInstallation from "./pages/services/TileInstallation";
import FlooringInstallation from "./pages/services/FlooringInstallation";
import HandymanServices from "./pages/services/HandymanServices";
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
import InvestmentGuidePage from "./pages/InvestmentGuidePage";
import NotFoundPage from "./pages/NotFoundPage";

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
