import { motion } from 'framer-motion';
import { CheckCircle2, FileText, Landmark, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import LocationSchema from '../../components/seo/LocationSchema';
import LocationHero from '../../components/locations/LocationHero';
import LocalMap from '../../components/locations/LocalMap';
import ServiceFAQ from '../../components/shared/ServiceFAQ';
import RelatedProjects from '../../components/locations/RelatedProjects';
import SEO from '../../components/SEO';

const Manor = () => {
    const city = "Manor";
    const fullCity = "Manor, PA";

    const faqs = [
        {
            question: `Are you actually based in Manor, or just serving it?`,
            answer: `BrownBoot Repairs & Remodeling is based in Manor. This is our home borough, so Manor jobs are local work for us, not a far-edge service call. We handle residential remodeling and repair from here, including tile, bathrooms, flooring, basements, kitchens, finish carpentry, and select handyman jobs.`
        },
        {
            question: `What kinds of Manor homes do you usually work in?`,
            answer: `Manor has a mix of older borough houses, ranch and split-level homes, and later neighborhood builds. We plan the work around the house you actually have: floor height, existing tile, basement moisture, and the finish details that make a remodel feel complete.`
        },
        {
            question: `Do I need a permit for a bathroom, basement, or flooring project in Manor?`,
            answer: `Some repairs are straightforward, and some remodels need a permit. We look at the scope first, then help you understand what the job requires before work starts. The goal is a finished room that is safe, tidy, and built to last.`
        },
        {
            question: `Can you take on a smaller repair in Manor, not just a full remodel?`,
            answer: `Yes. Alongside kitchen, bath, basement, tile, and flooring work, we take on select interior repairs and finish fixes. If a Manor homeowner has a punch list that keeps getting pushed back, we can look at those items too.`
        }
    ];

    return (
        <>
            <SEO
                title={`${fullCity} Home Remodeling & Repair | BrownBoot`}
                description={`Owner-operated remodeling and repair in ${fullCity}. BrownBoot is based in Manor and handles tile, bathrooms, flooring, basements, kitchens, finish carpentry, and select handyman work.`}
                keywords={`Manor PA Remodeling, Home Repair Manor PA, Tile Installation Manor, Bathroom Remodel Manor PA, Flooring Installation Manor`}
                canonical="https://www.brownbootrr.com/locations/manor"
            />

            <LocationSchema
                name={`BrownBoot Repairs & Remodeling - ${city}`}
                description={`Manor-based residential remodeling and repair. Tile, bathrooms, flooring, basements, kitchens, interior carpentry, and select handyman services.`}
                image="/logo-primary.webp"
                url={`https://www.brownbootrr.com/locations/manor`}
                telephone="724-995-3320"
                address={{ streetAddress: "115 McMahon Dr.", addressLocality: "Manor", addressRegion: "PA", postalCode: "15665", addressCountry: "US" }}
                geo={{ latitude: 40.3345, longitude: -79.6703 }}
                areaServed={[{ name: city }]}
                hasMap="https://maps.google.com/maps?q=Manor%2C%20PA%2015665"
            />

            <LocationHero
                city={city}
                subtitle={`Manor is home base. From borough streets to the neighborhoods around Route 993, we remodel and repair the rooms Manor families actually live in.`}
            />

            <RelatedProjects city={city} />

            <section className="py-24 bg-white">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">The Manor Home-Base Advantage</span>
                            <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-8 tracking-tight">
                                Remodeling from <span className="text-primary">right here in Manor</span>
                            </h2>
                            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                                BrownBoot is an owner-operated remodeling and repair company, and Manor is where we work from. That matters on a bathroom tear-out, a tile shower, or a basement finish: we are close enough to check the job, keep the site in order, and finish the details that get skipped when a crew is stretched across too many towns.
                            </p>

                            <div className="space-y-4 mb-8">
                                <div className="flex items-center gap-3 text-slate-800 font-bold">
                                    <CheckCircle2 className="w-5 h-5 text-primary" />
                                    <span>Based in Manor, not visiting from out of the area</span>
                                </div>
                                <div className="flex items-center gap-3 text-slate-800 font-bold">
                                    <CheckCircle2 className="w-5 h-5 text-primary" />
                                    <span>Tile, baths, floors, basements, kitchens, and finish work</span>
                                </div>
                                <div className="flex items-center gap-3 text-slate-800 font-bold">
                                    <CheckCircle2 className="w-5 h-5 text-primary" />
                                    <span>Select handyman repairs for the jobs that pile up</span>
                                </div>
                            </div>

                            <p className="text-slate-600 italic border-l-4 border-secondary pl-6 py-2">
                                "If you live in Manor, you should be able to call a local remodeler who still shows up, measures twice, and leaves the house cleaner than a rushed job would."
                            </p>
                        </motion.div>

                        <div className="bg-slate-950 rounded-[2.5rem] p-8 md:p-12 text-white relative overflow-hidden shadow-2xl">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/20 rounded-full blur-3xl -mr-32 -mt-32"></div>
                            <div className="relative z-10">
                                <h3 className="text-2xl font-display font-bold mb-6">Manor Project Planning</h3>
                                <p className="text-slate-400 mb-8 leading-relaxed">
                                    Manor houses are not all the same age or layout. We look at the existing structure, the wet areas, and the finish work before we talk about tile, cabinets, or a new floor.
                                </p>
                                <ul className="space-y-4 mb-10">
                                    <li className="flex gap-4">
                                        <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center shrink-0">
                                            <Landmark className="w-5 h-5 text-primary" />
                                        </div>
                                        <div>
                                            <h4 className="font-bold">Scope Before Demo</h4>
                                            <p className="text-sm text-slate-400">We walk the rooms, note the conditions, and quote the work that actually needs to happen.</p>
                                        </div>
                                    </li>
                                    <li className="flex gap-4">
                                        <div className="w-10 h-10 rounded-xl bg-secondary/20 flex items-center justify-center shrink-0">
                                            <MapPin className="w-5 h-5 text-secondary" />
                                        </div>
                                        <div>
                                            <h4 className="font-bold">Neighborhood Logistics</h4>
                                            <p className="text-sm text-slate-400">Manor jobs are close to home base, which helps with visits, material drop-off, and follow-up.</p>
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
                                    <Link
                                        to="/investment-guide"
                                        className="inline-flex items-center gap-2 bg-white/10 backdrop-blur border border-white/20 text-white w-full justify-center py-4 rounded-xl font-bold hover:bg-white/20 transition-all font-display text-center"
                                    >
                                        See Price Guide
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <LocalMap
                city={city}
                mapEmbedUrl="https://maps.google.com/maps?q=Manor%2C%20PA%2015665&z=13&output=embed"
                directions={[
                    {
                        from: "Manor Borough / Route 993",
                        text: "We work throughout Manor, from the borough core to the residential streets that run off the main corridor."
                    },
                    {
                        from: "Nearby Westmoreland towns",
                        text: "Manor sits close to Irwin, Jeannette, and North Huntingdon, so a Manor project is easy for us to schedule and check in on."
                    }
                ]}
            />

            <ServiceFAQ faqs={faqs} title={`${city} Remodeling FAQ`} />

            <section className="py-24 bg-slate-50">
                <div className="container mx-auto px-4 max-w-4xl text-center">
                    <div className="bg-white rounded-[3rem] p-12 md:p-20 border border-slate-100 shadow-sm relative overflow-hidden">
                        <FileText className="w-16 h-16 text-primary mx-auto mb-8" />
                        <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-6">Planning a Remodel in {city}?</h2>
                        <p className="text-lg text-slate-600 mb-10">
                            Start with a visit. We will look at the rooms, talk through tile, flooring, bath, basement, kitchen, or repair work, and give you a clear quote for the Manor house in front of us.
                        </p>
                        <div className="flex flex-col sm:flex-row justify-center gap-6">
                            <Link
                                to="/quote"
                                className="bg-primary text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-red-700 transition-all shadow-xl shadow-primary/20 font-display text-center"
                            >
                                Get Free Quote
                            </Link>
                            <Link
                                to="/investment-guide"
                                className="bg-slate-100 text-slate-800 border border-slate-200 px-10 py-5 rounded-full font-bold text-lg hover:bg-slate-200 transition-all font-display text-center"
                            >
                                See Price Guide
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Manor;
