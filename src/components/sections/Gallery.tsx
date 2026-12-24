import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { recentProjectPhotos } from "../../lib/galleryPhotos";

export function Gallery() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-primary font-bold tracking-wider uppercase text-sm mb-2">Our Work</h2>
          <h3 className="text-4xl font-display font-bold text-slate-900">Recent Projects</h3>
          <p className="text-slate-600 mt-4 max-w-2xl mx-auto">
            A few finished jobs from homes across Westmoreland County.
          </p>
          <div className="mt-8">
            <Link to="/gallery" className="text-link font-bold inline-flex items-center gap-2 hover:gap-3 transition-all">
              View Full Gallery <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {recentProjectPhotos.map((photo, index) => (
            <motion.figure
              key={photo.src}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="m-0"
            >
              <Link to="/gallery" className="block aspect-square overflow-hidden bg-slate-200">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </Link>
              {photo.label ? (
                <figcaption className="mt-3 text-sm font-medium tracking-wide text-slate-600">
                  {photo.label}
                </figcaption>
              ) : null}
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
