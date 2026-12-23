import { Helmet } from 'react-helmet-async';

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
        image: image.startsWith('http') ? image : `https://www.brownbootrr.com${image}`,
        provider: {
            "@type": "HomeAndConstructionBusiness",
            name: "BrownBoot Repairs & Remodeling",
            url: "https://www.brownbootrr.com",
            telephone: "724-995-3320",
            address: {
                "@type": "PostalAddress",
                streetAddress: "115 McMahon Dr.",
                addressLocality: "Manor",
                addressRegion: "PA",
                postalCode: "15665",
                addressCountry: "US",
            },
        },
        areaServed: {
            "@type": "AdministrativeArea",
            name: "Westmoreland County, PA",
        },
    };

    return (
        <Helmet>
            <script type="application/ld+json">
                {JSON.stringify(jsonLd)}
            </script>
        </Helmet>
    );
};

export default ServiceSchema;
