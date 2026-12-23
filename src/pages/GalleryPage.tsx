import { motion } from 'framer-motion';
import { Camera, Home, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

const projects = [
    {
        image: "/gallery-kitchen.webp",
        title: "Modern Kitchen Transformation",
        category: "Full Remodel",
        description: "A complete kitchen overhaul featuring custom white cabinetry, premium granite finishes, and a modern open-concept layout."
    },
    {
        image: "/kitchen-after-2.webp",
        title: "Kitchen - Detail & Finish",
        category: "Full Remodel",
        description: "Highlighting the high-end hardware, custom shelving, and meticulous attention to detail in the finished space."
    },
    {
        image: "/kitchen-during-1.webp",
        title: "Living Room Remodel in Progress",
        category: "Full Remodel",
        description: "A look at the professional installation process and utility updates during the peak of this major transformation."
    },
    {
        image: "/project-kitchen-before-1.webp",
        title: "Kitchen - Before",
        category: "Full Remodel",
        description: "The original state of the kitchen, showcasing the dramatic improvement in functionality and style."
    },
    {
        image: "/bathroom-after-1.webp",
        title: "Bedroom Refresh",
        category: "Remodeling",
        description: "From dated carpet to modern flooring and fresh paint, this bedroom was completely revitalized for a cozy, premium feel."
    },
    {
        image: "/project-bedroom-before-1.webp",
        title: "Bedroom - Before",
        category: "Remodeling",
        description: "Initial state of the bedroom prior to our team stepping in to modernize the space."
    },
    {
        image: "/living-after-1.webp",
        title: "Living Room Floor Update",
        category: "Flooring",
        description: "Installation of high-durability modern flooring that completely changes the aesthetic and feel of the main living area."
    },
    {
        image: "/gallery-bathroom.webp",
        title: "Bathroom Modernization",
        category: "Bathroom",
        description: "A sleek, clean bathroom update featuring new tiling and fixtures for a professional finish."
    },
    {
        image: "/framing-1.webp",
        title: "Structural Framing",
        category: "Additions",
        description: "Professional structural framing for a new home addition, highlighting our expert carpentry work."
    }
];

const GalleryPage = () => {
    return (
        <div className="pt-24 pb-20">
            <SEO
                title="Project Gallery | BrownBoot Repairs & Remodeling"
                description="Explore our portfolio of high-end home remodeling projects across Westmoreland County, including kitchens, bathrooms, and custom basements."
                keywords="Home Remodeling Gallery, Kitchen Photos, Bathroom Renovation Portfolio, Custom Carpentry Showcase"
                canonical="https://www.brownbootrr.com/gallery"
            />

            {/* Hero Section */}
            <section className="relative py-20 bg-slate-950 overflow-hidden">
                <div className="absolute inset-0 bg-[url('/gallery-kitchen.webp')] bg-cover bg-center opacity-20"></div>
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
                            A showcase of our commitment to craftsmanship, quality, and stunning home transformations.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Gallery Grid */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {projects.map((project, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="group bg-slate-50 rounded-[2.5rem] overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-500"
                            >
                                <div className="aspect-[4/3] overflow-hidden relative">
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        width={800}
                                        height={600}
                                        loading="lazy"
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                                        <Camera className="text-white w-10 h-10" />
                                    </div>
                                    <div className="absolute top-6 left-6">
                                        <span className="bg-white/90 backdrop-blur-sm text-slate-900 text-xs font-bold px-4 py-2 rounded-full shadow-sm uppercase tracking-wider">
                                            {project.category}
                                        </span>
                                    </div>
                                </div>
                                <div className="p-8">
                                    <h3 className="text-2xl font-display font-bold text-slate-900 mb-3">{project.title}</h3>
                                    <p className="text-slate-600 leading-relaxed mb-6 italic">
                                        {project.description}
                                    </p>
                                    <div className="pt-6 border-t border-slate-200 flex items-center justify-between">
                                        <div className="flex items-center gap-2 text-slate-400 text-sm">
                                            <Home className="w-4 h-4" />
                                            <span>Full Transformation</span>
                                        </div>
                                        <Link
                                            to="/contact"
                                            className="text-link font-bold text-sm hover:underline"
                                        >
                                            Inquire Project
                                        </Link>
                                    </div>
                                </div>
                            </motion.div>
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
