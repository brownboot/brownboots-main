import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import { ROUTE_LABELS } from "../../lib/seo";
import { SITE_ORIGIN } from "../../lib/site";

const BreadcrumbSchema = () => {
  const { pathname } = useLocation();
  const normalized = pathname.replace(/\/$/, "") || "/";

  if (normalized === "/") {
    return null;
  }

  const crumbs = [{ name: "Home", path: "/" }];
  if (normalized.startsWith("/services/") && normalized !== "/services") {
    crumbs.push({ name: "Services", path: "/services" });
  }
  if (normalized.startsWith("/locations/") && normalized !== "/locations") {
    crumbs.push({ name: "Service Areas", path: "/locations" });
  }
  crumbs.push({
    name: ROUTE_LABELS[normalized] ?? "Page",
    path: normalized,
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: crumb.path === "/" ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${crumb.path}`,
    })),
  };

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
    </Helmet>
  );
};

export default BreadcrumbSchema;
