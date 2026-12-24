import { motion } from 'framer-motion';
import { ChefHat, Bath, Droplets, ArrowRight, Box, Scaling, CheckCircle2, Grid3x3, Layers, Wrench, PaintBucket } from 'lucide-react';
import { Link } from 'react-router-dom';

const services = [
  {
    title: "Kitchen Remodeling",
    description: "From custom cabinetry to modern layouts, we create kitchens that serve as the heart of your home.",
    icon: ChefHat,
    link: "/services/kitchen-remodeling",
    features: ["Custom Cabinetry", "Quartz/Granite Counters", "Modern Lighting"]
  },
  {
    title: "Bathroom Remodeling",
    description: "Transform your dated bathroom into a luxury spa-like retreat with expert tile work and fixtures.",
    icon: Bath,
    link: "/services/bathroom-remodeling",
    features: ["Custom Tile Showers", "Vanity Installation", "Space Optimization"]
  },
  {
    title: "Basement Remodeling",
    description: "Unlock the full potential of your home by converting your basement into a beautiful space.",
    icon: Box,
    link: "/services/basement-remodeling",
    features: ["Finished Living Areas", "Home Offices", "Custom Bars"]
  },
  {
    title: "Trim Carpentry",
    description: "The fine details that define a custom home. Master-class crown molding and built-ins.",
    icon: Scaling,
    link: "/services/trim-carpentry",
    features: ["Crown Molding", "Custom Built-ins", "Decorative Trim"]
  },
  {
    title: "Water Damage Restoration",
    description: "Repair and restore rooms after water damage, including drywall, flooring, tile, and finish work.",
    icon: Droplets,
    link: "/services/water-damage-restoration",
    features: ["Drywall Repair", "Flooring & Tile", "Finish Restoration"]
  },
  {
    title: "Tile Installation",
    description: "Shower walls, bathroom floors, and kitchen backsplashes set with careful layout and clean finishing.",
    icon: Grid3x3,
    link: "/services/tile-installation",
    features: ["Shower Surrounds", "Floor Tile", "Kitchen Backsplashes"]
  },
  {
    title: "Flooring Installation",
    description: "Luxury vinyl, hardwood, and laminate installed with attention to the subfloor, transitions, and trim.",
    icon: Layers,
    link: "/services/flooring-installation",
    features: ["Luxury Vinyl", "Hardwood & Laminate", "Transitions & Trim"]
  },
  {
    title: "Handyman Services",
    description: "Select interior repairs and finish fixes for the jobs that keep adding up around the house.",
    icon: Wrench,
    link: "/services/handyman-services",
    features: ["Interior Repairs", "Finish Fixes", "Punch-List Work"]
  },
  {
    title: "Drywall Repair",
    description: "Wall and ceiling patches, plus drywall replacement after leaks or everyday damage.",
    icon: PaintBucket,
    link: "/services/drywall-repair",
    features: ["Wall Patches", "Ceiling Repair", "Finish Work"]
  }
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-primary font-bold tracking-wider uppercase text-sm mb-4">Our Expertise</h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold text-slate-900 tracking-tight">Premium Remodeling Services</h3>
          <p className="text-slate-600 mt-6 max-w-2xl mx-auto text-lg leading-relaxed">
            From precision repairs to complete transformations, we bring master-class craftsmanship to every corner of your home.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-white rounded-2xl p-8 border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-14 h-14 bg-slate-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary/10 transition-colors">
                <service.icon className="w-7 h-7 text-primary" />
              </div>
              <h4 className="text-2xl font-display font-bold text-slate-900 mb-4">{service.title}</h4>
              <p className="text-slate-600 mb-6 line-clamp-2 italic">
                "{service.description}"
              </p>
              <ul className="space-y-3 mb-8">
                {service.features.map((feature, fidx) => (
                  <li key={fidx} className="flex items-center gap-2 text-slate-700 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link
                to={service.link}
                className="inline-flex items-center gap-2 font-bold text-link group-hover:gap-3 transition-all"
                aria-label={`${service.title} details`}
              >
                Learn More
                <span className="sr-only"> about {service.title}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <p className="text-slate-500 font-medium mb-6 italic">Looking for something specific?</p>
          <Link
            to="/quote"
            className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-full font-bold hover:bg-red-700 transition-all shadow-lg shadow-primary/20"
          >
            Get Your Free Quote <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
