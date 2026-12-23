import { Link } from "react-router-dom";
import { RELATED_SERVICES, TOWN_LINKS } from "../../lib/seo";

const RelatedLinks = ({ servicePath }: { servicePath: string }) => {
  const related = RELATED_SERVICES[servicePath] ?? [];

  return (
    <section className="py-20 bg-white border-t border-slate-100">
      <div className="container mx-auto px-4 max-w-5xl">
        <h2 className="text-3xl font-display font-bold text-slate-900 mb-4">
          Related remodeling work
        </h2>
        <p className="text-slate-600 mb-8 leading-relaxed">
          Many projects sit next to another room or finish. These pages cover the work that often goes with this service.
        </p>
        <ul className="flex flex-wrap gap-3 mb-12">
          {related.map((item) => (
            <li key={item.href}>
              <Link
                to={item.href}
                className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-4 py-2 font-bold text-slate-800 hover:border-primary/30 hover:text-primary transition-colors"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <h3 className="text-2xl font-display font-bold text-slate-900 mb-4">
          Towns we serve
        </h3>
        <p className="text-slate-600 mb-6 leading-relaxed">
          BrownBoot is based in Manor and works in these Westmoreland County communities.
        </p>
        <ul className="flex flex-wrap gap-3">
          {TOWN_LINKS.map((town) => (
            <li key={town.href}>
              <Link
                to={town.href}
                className="inline-flex items-center rounded-full border border-slate-200 px-4 py-2 font-bold text-slate-800 hover:border-primary/30 hover:text-primary transition-colors"
              >
                {town.name} remodeling
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default RelatedLinks;
