import { Helmet } from "react-helmet-async";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_TEL,
  SITE_ORIGIN,
} from "../../lib/site";

const HomeBusinessSchema = () => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["HomeAndConstructionBusiness", "LocalBusiness"],
    name: "BrownBoot Repairs & Remodeling",
    description:
      "Owner-operated residential remodeling and repair company based in Manor, PA. Tile installation, bathroom remodeling, flooring, basements, kitchens, interior carpentry, and select handyman services across Westmoreland County.",
    url: `${SITE_ORIGIN}/`,
    image: `${SITE_ORIGIN}/og-image.jpg`,
    logo: `${SITE_ORIGIN}/logo-primary.webp`,
    telephone: CONTACT_PHONE_TEL,
    email: CONTACT_EMAIL,
    address: {
      "@type": "PostalAddress",
      streetAddress: "115 McMahon Dr.",
      addressLocality: "Manor",
      addressRegion: "PA",
      postalCode: "15665",
      addressCountry: "US",
    },
    areaServed: [
      { "@type": "City", name: "Manor" },
      { "@type": "City", name: "Irwin" },
      { "@type": "City", name: "Greensburg" },
      { "@type": "City", name: "Murrysville" },
      { "@type": "City", name: "Export" },
      { "@type": "City", name: "Jeannette" },
      { "@type": "City", name: "North Huntingdon" },
      { "@type": "AdministrativeArea", name: "Westmoreland County, PA" },
    ],
    sameAs: [
      "https://www.facebook.com/brownbootrr",
      "https://www.instagram.com/brownbootrr/",
    ],
  };

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
    </Helmet>
  );
};

export default HomeBusinessSchema;
