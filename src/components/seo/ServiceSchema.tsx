import { Helmet } from "react-helmet-async";
import {
  BUSINESS_ADDRESS,
  BUSINESS_ID,
  BUSINESS_NAME,
  BUSINESS_URL,
} from "../../lib/seo";
import { CONTACT_PHONE_TEL } from "../../lib/site";

interface ServiceSchemaProps {
  name: string;
  description: string;
  url: string;
  image: string;
}

const ServiceSchema = ({ name, description, url, image }: ServiceSchemaProps) => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url,
    image: image.startsWith("http") ? image : `https://www.brownbootrr.com${image}`,
    provider: {
      "@type": "HomeAndConstructionBusiness",
      "@id": BUSINESS_ID,
      name: BUSINESS_NAME,
      url: BUSINESS_URL,
      telephone: CONTACT_PHONE_TEL,
      address: {
        "@type": "PostalAddress",
        ...BUSINESS_ADDRESS,
      },
    },
    areaServed: {
      "@type": "AdministrativeArea",
      name: "Westmoreland County, PA",
    },
  };

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
    </Helmet>
  );
};

export default ServiceSchema;
