import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const projects = [
    {
        image: "/gallery/kitchen-gray.webp",
        title: "Finished Kitchen Update",
        category: "Kitchen Remodeling",
        width: 1400,
        height: 1050,
    },
    {
        image: "/gallery/bathroom-walk-in-shower.webp",
        title: "Walk-In Shower Bath",
        category: "Bathroom Remodeling",
        width: 1400,
        height: 1050,
    },
    {
        image: "/gallery/flooring-living.webp",
        title: "Wood-Look Flooring",
        category: "Flooring Installation",
        width: 1050,
        height: 1400,
    },
    {
        image: "/gallery/door-interior.webp",
        title: "Interior Door and Trim",
        category: "Trim & Carpentry",
        width: 1080,
        height: 1351,
    }
];

interface RelatedProjectsProps {
    city?: string;
    limit?: number;
}

const RelatedProjects = ({ limit = 3 }: RelatedProjectsProps) => {
    const visibleProjects = projects.slice(0, limit);

    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                    <div>
                        <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">Proven Results</span>
                        <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900">
                            Recent Projects
                        </h2>
                    </div>
                    <Link to="/gallery" className="text-link font-bold flex items-center gap-2 hover:gap-3 transition-all">
                        View Full Gallery <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {visibleProjects.map((project, index) => (
                        <motion.div
                            key={project.image}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group relative h-[400px] overflow-hidden rounded-3xl"
                        >
                            <img
                                src={project.image}
                                alt={project.title}
                                width={project.width}
                                height={project.height}
                                loading="lazy"
                                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/20 to-transparent opacity-90 transition-opacity"></div>
                            <div className="absolute inset-0 p-8 flex flex-col justify-end">
                                <span className="text-primary font-bold text-sm uppercase tracking-wider mb-2">{project.category}</span>
                                <h4 className="text-white font-bold text-2xl mb-1">{project.title}</h4>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default RelatedProjects;
