import { Link } from "react-router-dom";
import { PRIORITY_SERVICES } from "../../lib/seo";

const TownServices = ({ city }: { city: string }) => {
  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mb-12">
          <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">
            Local remodeling
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-4">
            Services in {city}
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            BrownBoot handles residential remodeling and repair for {city} homeowners.
            These are the jobs we take on most often, from a tile shower to a finished basement.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PRIORITY_SERVICES.map((service) => (
            <Link
              key={service.href}
              to={service.href}
              className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm hover:shadow-md hover:border-primary/20 transition-all"
            >
              <h3 className="font-display font-bold text-xl text-slate-900 mb-2">
                {service.name} in {city}
              </h3>
              <p className="text-slate-600 leading-relaxed">{service.summary}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TownServices;
