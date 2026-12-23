import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { canonicalUrl, SITE_ORIGIN } from '../lib/site';
import BreadcrumbSchema from './seo/BreadcrumbSchema';

interface SEOProps {
    title: string;
    description: string;
    keywords?: string;
    canonical?: string;
    noindex?: boolean;
    image?: string;
}

const DEFAULT_OG_IMAGE = `${SITE_ORIGIN}/og-image.jpg`;

const SEO = ({ title, description, keywords, canonical, noindex, image }: SEOProps) => {
    const { pathname } = useLocation();
    const canonicalHref = noindex
        ? undefined
        : canonicalUrl(canonical ?? pathname);
    const ogImage = image
        ? (image.startsWith("http") ? image : `${SITE_ORIGIN}${image}`)
        : DEFAULT_OG_IMAGE;

    return (
        <>
        <BreadcrumbSchema />
        <Helmet>
            <title>{title}</title>
            <meta name="description" content={description} />
            {keywords && <meta name="keywords" content={keywords} />}
            {noindex && <meta name="robots" content="noindex, nofollow" />}
            {canonicalHref && <link rel="canonical" href={canonicalHref} />}
            <meta property="og:site_name" content="BrownBoot Repairs & Remodeling" />
            <meta property="og:title" content={title} />
            <meta property="og:description" content={description} />
            <meta property="og:type" content="website" />
            {canonicalHref && <meta property="og:url" content={canonicalHref} />}
            <meta property="og:image" content={ogImage} />
            <meta property="og:image:alt" content="BrownBoot Repairs & Remodeling" />
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={title} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={ogImage} />
        </Helmet>
        </>
    );
};

export default SEO;
