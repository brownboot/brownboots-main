import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { galleryPhotos } from '../lib/galleryPhotos';

const GalleryPage = () => {
    return (
        <div className="pt-24 pb-20">
            <SEO
                title="Project Gallery | BrownBoot Repairs & Remodeling"
                description="See finished bathroom, kitchen, flooring, trim, and deck work from BrownBoot Repairs & Remodeling in Westmoreland County."
                keywords="Home Remodeling Gallery, Kitchen Photos, Bathroom Renovation Portfolio, Custom Carpentry Showcase"
                canonical="https://www.brownbootrr.com/gallery"
            />

            {/* Hero Section */}
            <section className="relative py-20 bg-slate-950 overflow-hidden">
                <div className="absolute inset-0 bg-[url('/gallery/bathroom-walk-in-shower.webp')] bg-cover bg-center opacity-20"></div>
                <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-950/80 to-slate-950"></div>

                <div className="container mx-auto px-4 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="max-w-3xl mx-auto"
                    >
                        <Link to="/" className="inline-flex items-center gap-2 text-primary font-bold mb-6 hover:gap-3 transition-all">
                            <ArrowLeft className="w-4 h-4" /> Back to Home
                        </Link>
                        <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">
                            Project <span className="text-primary">Gallery</span>
                        </h1>
                        <p className="text-xl text-slate-400 leading-relaxed">
                            Finished bathrooms, kitchens, floors, trim, and decks from recent BrownBoot jobs.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Gallery Grid */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
                        {galleryPhotos.map((photo, index) => (
                            <motion.figure
                                key={photo.src}
                                initial={{ opacity: 0, y: 16 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: Math.min(index, 5) * 0.05 }}
                                className="m-0"
                            >
                                <div className="aspect-square overflow-hidden bg-slate-100">
                                    <img
                                        src={photo.src}
                                        alt={photo.alt}
                                        width={photo.width}
                                        height={photo.height}
                                        loading={index < 3 ? "eager" : "lazy"}
                                        decoding="async"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                {photo.label ? (
                                    <figcaption className="mt-4 text-sm font-medium tracking-wide text-slate-600">
                                        {photo.label}
                                    </figcaption>
                                ) : null}
                            </motion.figure>
                        ))}
                    </div>

                    {/* Contact Callout */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mt-24 bg-slate-900 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -mr-48 -mt-48"></div>
                        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -ml-48 -mb-48"></div>

                        <div className="relative z-10 max-w-2xl mx-auto">
                            <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-8">
                                Ready to start your <span className="text-primary">own story?</span>
                            </h2>
                            <p className="text-lg text-slate-400 mb-10 leading-relaxed">
                                Let's bring this same level of craftsmanship to your home. Contact us today for a consultation.
                            </p>
                            <Link
                                to="/contact"
                                className="inline-block bg-primary text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-red-700 transition-all shadow-xl shadow-primary/20 font-display"
                            >
                                Get a Quote
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default GalleryPage;
