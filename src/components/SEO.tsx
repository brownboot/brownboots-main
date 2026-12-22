import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { canonicalUrl } from '../lib/site';

interface SEOProps {
    title: string;
    description: string;
    keywords?: string;
    canonical?: string;
    noindex?: boolean;
}

const SEO = ({ title, description, keywords, canonical, noindex }: SEOProps) => {
    const { pathname } = useLocation();
    const canonicalHref = noindex
        ? undefined
        : canonicalUrl(canonical ?? pathname);

    return (
        <Helmet>
            <title>{title}</title>
            <meta name="description" content={description} />
            {keywords && <meta name="keywords" content={keywords} />}
            {noindex && <meta name="robots" content="noindex, nofollow" />}
            {canonicalHref && <link rel="canonical" href={canonicalHref} />}
            <meta property="og:title" content={title} />
            <meta property="og:description" content={description} />
            <meta property="og:type" content="website" />
            {canonicalHref && <meta property="og:url" content={canonicalHref} />}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={title} />
            <meta name="twitter:description" content={description} />
        </Helmet>
    );
};

export default SEO;
