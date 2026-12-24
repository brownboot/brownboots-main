
import { motion } from 'framer-motion';
import { CheckCircle2, FileText, Landmark, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import LocationSchema from '../../components/seo/LocationSchema';
import LocationHero from '../../components/locations/LocationHero';
import LocalMap from '../../components/locations/LocalMap';
import ServiceFAQ from '../../components/shared/ServiceFAQ';
import RelatedProjects from '../../components/locations/RelatedProjects';
import TownServices from '../../components/locations/TownServices';
import SEO from '../../components/SEO';

const Irwin = () => {
    const city = "Irwin";
    const fullCity = "Irwin, PA";

    const faqs = [
        {
            question: `How does the building permit process work in Irwin Borough vs. North Huntingdon?`,
            answer: `While we serve the entire Norwin area, the processes differ. Irwin Borough handles its own zoning, while many surrounding addresses fall under North Huntingdon's jurisdiction. We coordinate directly with the respective municipal offices (including Shari Martino's office in Irwin) to ensure your project complies with the specific local codes of your street.`
        },
        {
            question: `Does the clay-heavy soil in neighborhoods like Penns Woods affect remodeling?`,
            answer: `Yes, the Westmoreland series silt loam in the Irwin area can have high clay content. That matters for basement finishing, flooring, and tile work, because moisture and an uneven base show up quickly in a finished room. We look at those conditions before we quote the remodel.`
        },
        {
            question: `Are you a registered contractor for MAWC service areas?`,
            answer: `We work within the Municipal Authority of Westmoreland County (MAWC) service area in Irwin. For kitchen and bathroom remodels, we coordinate the plumbing details the job actually needs.`
        },
        {
            question: `Do you handle historic renovations near the Lamp Theatre?`,
            answer: `Yes. Older homes near the Lamp Theatre often need careful interior work. Whether it's restoring crown molding in a Victorian-style home downtown or modernizing a kitchen in the Norwin area, we keep the character of the house while updating the rooms you use.`
        }
    ];

    return (
        <>
            <SEO
                title="Irwin PA Remodeling | Bathrooms, Kitchens & Flooring | BrownBoot"
                description={`Tile, bathroom, flooring, basement, and kitchen remodeling in Irwin, PA, from downtown near the Lamp Theatre to Penns Woods and Norwin Estates nearby.`}
                keywords={`Irwin PA Remodeling, Home Repair Irwin, Kitchen Remodel Irwin PA, Bathroom Renovation Irwin, ${fullCity} Contractor`}
                canonical="https://www.brownbootrr.com/locations/irwin"
            />

            <LocationSchema
                description={`Residential remodeling and repair for Irwin homeowners, including tile, bathrooms, flooring, basements, kitchens, and finish carpentry.`}
                url={`https://www.brownbootrr.com/locations/irwin`}
                areaServed={[{ name: city, wikidataId: "Q1017387" }]}
                hasMap="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3043.374465804245!2d-79.7028!3d40.3340!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8834ef1f79391ab1%3A0x6337a5be893c52e1!2sIrwin%2C%20PA!5e0!3m2!1sen!2sus!4v1709920000000!5m2!1sen!2sus"
            />

            <LocationHero
                city={city}
                subtitle={`From the historic charm near the Lamp Theatre to the modern estates of Lincoln Hills, Sunset Valley, and Norwin Estates, we're your trusted neighborhood craftsmen.`}
            />

            <RelatedProjects city={city} />

            <TownServices city={city} />

            {/* Hyper-Local Advantage Section */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">The Irwin Expert Advantage</span>
                            <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-8 tracking-tight">
                                Deep Roots in the <span className="text-primary">Norwin Community</span>
                            </h2>
                            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                                Remodeling in the Irwin area means working with the house and the neighborhood in front of us. From homes around <strong>Circleville</strong> to streets that sit near the <strong>North Huntingdon</strong> and Borough line, we plan tile, bath, floor, basement, and kitchen work around the rooms Irwin families actually use.
                            </p>

                            <div className="space-y-4 mb-8">
                                <div className="flex items-center gap-3 text-slate-800 font-bold">
                                    <CheckCircle2 className="w-5 h-5 text-primary" />
                                    <span>Tile, baths, floors, basements, and kitchens</span>
                                </div>
                                <div className="flex items-center gap-3 text-slate-800 font-bold">
                                    <CheckCircle2 className="w-5 h-5 text-primary" />
                                    <span>Norwin School District Area Specialist</span>
                                </div>
                                <div className="flex items-center gap-3 text-slate-800 font-bold">
                                    <CheckCircle2 className="w-5 h-5 text-primary" />
                                    <span>Finish carpentry and select interior repairs</span>
                                </div>
                            </div>

                            <p className="text-slate-600 italic border-l-4 border-primary pl-6 py-2">
                                "Whether we're working on a historic brick Victorian near Main Street or a modern colonial in <strong>Penns Woods</strong>, our commitment to Irwin families is unwavering."
                            </p>
                        </motion.div>

                        <div className="bg-slate-950 rounded-[2.5rem] p-8 md:p-12 text-white relative overflow-hidden shadow-2xl">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
                            <div className="relative z-10">
                                <h3 className="text-2xl font-display font-bold mb-6">Local Building Standards</h3>
                                <p className="text-slate-400 mb-8 leading-relaxed">
                                    We navigate the <strong>Pennsylvania UCC</strong> and local Borough amendments so you don't have to. Our familiarity with regional inspectors ensures a smooth process from permit to final inspection.
                                </p>
                                <ul className="space-y-4 mb-10">
                                    <li className="flex gap-4">
                                        <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center shrink-0">
                                            <Landmark className="w-5 h-5 text-primary" />
                                        </div>
                                        <div>
                                            <h4 className="font-bold">Zoning Authority Knowledge</h4>
                                            <p className="text-sm text-slate-400">Coordination with Irwin Borough & N. Huntingdon offices.</p>
                                        </div>
                                    </li>
                                    <li className="flex gap-4">
                                        <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center shrink-0">
                                            <MapPin className="w-5 h-5 text-primary" />
                                        </div>
                                        <div>
                                            <h4 className="font-bold">Neighborhood Logistics</h4>
                                            <p className="text-sm text-slate-400">Efficient staging for <strong>Sunset Valley</strong> & <strong>Lincoln Hills</strong> sites.</p>
                                        </div>
                                    </li>
                                </ul>
                                <div className="flex flex-col gap-4">
                                    <Link
                                        to="/quote"
                                        className="inline-flex items-center gap-2 bg-primary text-white w-full justify-center py-4 rounded-xl font-bold hover:bg-red-700 transition-all font-display text-center"
                                    >
                                        Get Free Quote
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <LocalMap
                city={city}
                mapEmbedUrl="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12173.8436402434!2d-79.713532!3d40.334032!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8834e94b7e19277f%3A0x6337a5be893c52e1!2sIrwin%2C%20PA%2015642!5e0!3m2!1sen!2sus!4v1709920000000!5m2!1sen!2sus"
                directions={[
                    {
                        from: "The Lamp Theatre / Main Street",
                        text: "We serve all the historic residences in the downtown Irwin corridor, bringing modern functionality to 19th-century architecture."
                    },
                    {
                        from: "Norwin High School Area",
                        text: "Just minutes from the high school, we handle family home updates in Penns Woods and Norwin Estates."
                    }
                ]}
            />

            <ServiceFAQ faqs={faqs} title={`${city} Remodeling FAQ`} />

            {/* Local Conversion Guide */}
            <section className="py-24 bg-slate-50">
                <div className="container mx-auto px-4 max-w-4xl text-center">
                    <div className="bg-white rounded-[3rem] p-12 md:p-20 border border-slate-100 shadow-sm relative overflow-hidden">
                        <FileText className="w-16 h-16 text-primary mx-auto mb-8" />
                        <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-6">Planning a Remodel in {city}?</h2>
                        <p className="text-lg text-slate-600 mb-10">
                            Start with a visit. We will look at the rooms and give you a clear quote for the Irwin house in front of us.
                        </p>
                        <div className="flex flex-col sm:flex-row justify-center gap-6">
                            <Link
                                to="/quote"
                                className="bg-primary text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-red-700 transition-all shadow-xl shadow-primary/20 font-display text-center"
                            >
                                Get Free Quote
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Irwin;
