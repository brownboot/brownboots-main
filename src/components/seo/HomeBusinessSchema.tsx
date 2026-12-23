import { Helmet } from "react-helmet-async";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_TEL,
  SITE_ORIGIN,
} from "../../lib/site";
import {
  BUSINESS_ADDRESS,
  BUSINESS_ID,
  BUSINESS_NAME,
  BUSINESS_URL,
} from "../../lib/seo";

const HomeBusinessSchema = () => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["HomeAndConstructionBusiness", "LocalBusiness"],
    "@id": BUSINESS_ID,
    name: BUSINESS_NAME,
    description:
      "Owner-operated residential remodeling and repair company based in Manor, PA. Tile installation, bathroom remodeling, flooring, basements, kitchens, interior carpentry, and select handyman services across Westmoreland County.",
    url: BUSINESS_URL,
    image: `${SITE_ORIGIN}/og-image.jpg`,
    logo: `${SITE_ORIGIN}/logo-primary.webp`,
    telephone: CONTACT_PHONE_TEL,
    email: CONTACT_EMAIL,
    address: {
      "@type": "PostalAddress",
      ...BUSINESS_ADDRESS,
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
