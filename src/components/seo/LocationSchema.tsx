import { Helmet } from "react-helmet-async";
import {
  BUSINESS_ADDRESS,
  BUSINESS_ID,
  BUSINESS_IMAGE,
  BUSINESS_NAME,
  BUSINESS_URL,
} from "../../lib/seo";
import { CONTACT_PHONE_TEL } from "../../lib/site";

interface LocationSchemaProps {
  description: string;
  url: string;
  areaServed: { name: string; wikidataId?: string }[];
  hasMap: string;
}

const LocationSchema = (props: LocationSchemaProps) => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["HomeAndConstructionBusiness", "LocalBusiness"],
    "@id": BUSINESS_ID,
    name: BUSINESS_NAME,
    description: props.description,
    image: BUSINESS_IMAGE,
    url: BUSINESS_URL,
    telephone: CONTACT_PHONE_TEL,
    address: {
      "@type": "PostalAddress",
      ...BUSINESS_ADDRESS,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 40.3345,
      longitude: -79.6703,
    },
    areaServed: props.areaServed.map((area) => ({
      "@type": "City",
      name: area.name,
      ...(area.wikidataId && { sameAs: `https://www.wikidata.org/wiki/${area.wikidataId}` }),
    })),
    hasMap: props.hasMap,
    mainEntityOfPage: props.url,
  };

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
    </Helmet>
  );
};

export default LocationSchema;
