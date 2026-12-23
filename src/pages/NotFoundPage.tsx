import { Link } from 'react-router-dom';
import { Home, Phone, Mail, ArrowRight } from 'lucide-react';
import SEO from '../components/SEO';
import {
    CONTACT_EMAIL,
    CONTACT_PHONE_DISPLAY,
    CONTACT_PHONE_TEL,
} from '../lib/site';

const NotFoundPage = () => {
    return (
        <div className="bg-white min-h-screen pt-28 pb-20">
            <SEO
                title="Page Not Found | BrownBoot Repairs & Remodeling"
                description="The page you requested could not be found. Browse BrownBoot services, request a quote, or contact our Westmoreland County remodeling team."
                noindex
            />

            <section className="container mx-auto px-4">
                <div className="max-w-3xl mx-auto text-center">
                    <p className="text-primary font-bold tracking-wider uppercase text-sm mb-4">404</p>
                    <h1 className="text-4xl md:text-6xl font-display font-bold text-slate-900 mb-6 tracking-tight">
                        We couldn&apos;t find that page
                    </h1>
                    <p className="text-xl text-slate-600 leading-relaxed mb-10">
                        The link may be outdated, or the page may have moved. Use the options below to get back on track, or reach out and we&apos;ll help you directly.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                        <Link
                            to="/"
                            className="inline-flex items-center justify-center gap-2 bg-primary text-white px-8 py-4 rounded-full font-bold hover:bg-red-700 transition-colors shadow-lg shadow-primary/20"
                        >
                            <Home className="w-5 h-5" />
                            Back to Home
                        </Link>
                        <Link
                            to="/quote"
                            className="inline-flex items-center justify-center gap-2 bg-slate-900 text-white px-8 py-4 rounded-full font-bold hover:bg-slate-800 transition-colors"
                        >
                            Get a Free Quote
                            <ArrowRight className="w-5 h-5" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left mb-12">
                        <Link to="/services" className="rounded-3xl border border-slate-100 bg-slate-50 p-6 hover:border-primary/30 hover:shadow-md transition-all">
                            <h2 className="font-display font-bold text-slate-900 mb-2">Our Services</h2>
                            <p className="text-slate-600 text-sm">Kitchens, bathrooms, basements, tile, flooring, trim, water damage restoration, and handyman work.</p>
                        </Link>
                        <Link to="/locations" className="rounded-3xl border border-slate-100 bg-slate-50 p-6 hover:border-primary/30 hover:shadow-md transition-all">
                            <h2 className="font-display font-bold text-slate-900 mb-2">Service Areas</h2>
                            <p className="text-slate-600 text-sm">See the Westmoreland County communities we serve.</p>
                        </Link>
                        <Link to="/gallery" className="rounded-3xl border border-slate-100 bg-slate-50 p-6 hover:border-primary/30 hover:shadow-md transition-all">
                            <h2 className="font-display font-bold text-slate-900 mb-2">Project Gallery</h2>
                            <p className="text-slate-600 text-sm">Browse recent remodeling work from our team.</p>
                        </Link>
                        <Link to="/contact" className="rounded-3xl border border-slate-100 bg-slate-50 p-6 hover:border-primary/30 hover:shadow-md transition-all">
                            <h2 className="font-display font-bold text-slate-900 mb-2">Contact Us</h2>
                            <p className="text-slate-600 text-sm">Send a message or start your project conversation.</p>
                        </Link>
                    </div>

                    <div className="rounded-[2rem] bg-slate-950 text-white p-8 md:p-10">
                        <h2 className="text-2xl font-display font-bold mb-3">Need help right away?</h2>
                        <p className="text-slate-300 mb-6">Call or email BrownBoot Repairs & Remodeling and we&apos;ll point you in the right direction.</p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <a
                                href={`tel:${CONTACT_PHONE_TEL}`}
                                className="inline-flex items-center justify-center gap-2 bg-primary text-white px-6 py-3 rounded-full font-bold hover:bg-red-700 transition-colors"
                            >
                                <Phone className="w-4 h-4" />
                                {CONTACT_PHONE_DISPLAY}
                            </a>
                            <a
                                href={`mailto:${CONTACT_EMAIL}`}
                                className="inline-flex items-center justify-center gap-2 border border-white/20 text-white px-6 py-3 rounded-full font-bold hover:bg-white/10 transition-colors"
                            >
                                <Mail className="w-4 h-4" />
                                {CONTACT_EMAIL}
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default NotFoundPage;
