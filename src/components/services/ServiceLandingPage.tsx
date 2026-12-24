import { motion } from 'framer-motion';
import { Calendar, CheckCircle, ClipboardCheck, HardHat, PencilRuler, Phone } from 'lucide-react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../SEO';
import ServiceSchema from '../seo/ServiceSchema';
import RelatedLinks from './RelatedLinks';
import { AnimatedGradient } from '../effects/AnimatedGradient';
import { Particles } from '../effects/Particles';
import { LightBeams } from '../effects/LightBeams';
import { CONTACT_PHONE_DISPLAY, CONTACT_PHONE_TEL } from '../../lib/site';

export interface ServiceLandingContent {
    seoTitle: string;
    seoDescription: string;
    seoKeywords: string;
    canonical: string;
    schemaName: string;
    heroImage: string;
    heroImageAlt: string;
    heroObjectPosition?: string;
    heroTitle: string;
    heroAccent: string;
    heroBody: string;
    quoteHref: string;
    vibeTitle: string;
    vibeAccent: string;
    vibeQuote: string;
    vibeBody: string;
    valueTitle: string;
    valueAccent: string;
    valueBody: string;
    valueCards: { label: string; title: string; description: string }[];
    referralCopy: string;
    detailsTitle: string;
    details: { title: string; description: string }[];
}

const processSteps = [
    { name: "Free Home Visit", icon: Calendar, desc: "We'll come look at the space, talk through how you use it, and note the conditions that affect the work." },
    { name: "Free Estimate", icon: ClipboardCheck, desc: "You get a clear written quote for the scope we discussed, with the materials and labor spelled out." },
    { name: "Selections", icon: PencilRuler, desc: "We help you choose materials that fit the room, the wear it will see, and the look you want." },
    { name: "The Work", icon: HardHat, desc: "Kyle's team protects the rest of the house, keeps the job tidy, and builds the work to last." },
    { name: "Walkthrough", icon: CheckCircle, desc: "We walk the finished work with you and take care of the details before we call the job done." },
];

const ServiceLandingPage = ({
    content,
    afterHero,
}: {
    content: ServiceLandingContent;
    afterHero?: ReactNode;
}) => {
    return (
        <div className="bg-white">
            <SEO
                title={content.seoTitle}
                description={content.seoDescription}
                keywords={content.seoKeywords}
                canonical={content.canonical}
            />
            <ServiceSchema
                name={content.schemaName}
                description={content.seoDescription}
                url={content.canonical}
                image={content.heroImage}
            />

            <section className="bg-slate-950 text-white pt-32 pb-24 relative overflow-hidden text-center">
                <div className="absolute inset-0 z-0 text-center">
                    <div className="absolute inset-0 bg-slate-950/70 z-10" />
                    <img
                        src={content.heroImage}
                        alt={content.heroImageAlt}
                        width={640}
                        height={640}
                        className="absolute inset-0 w-full h-full object-cover opacity-50"
                        style={content.heroObjectPosition ? { objectPosition: content.heroObjectPosition } : undefined}
                    />
                    <div className="absolute inset-0 opacity-30 pointer-events-none z-10">
                        <AnimatedGradient />
                        <Particles />
                        <LightBeams />
                    </div>
                </div>

                <div className="container mx-auto px-4 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="max-w-4xl mx-auto"
                    >
                        <span className="text-primary font-bold tracking-wider uppercase text-sm mb-4 block underline decoration-primary/30 underline-offset-8">Relatable & Approachable Service</span>
                        <h1 className="text-4xl md:text-6xl font-display font-bold mb-6 tracking-tight leading-tight">
                            {content.heroTitle} <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-primary">{content.heroAccent}</span>
                        </h1>
                        <p className="text-xl text-slate-300 leading-relaxed mb-10 max-w-3xl mx-auto">
                            {content.heroBody}
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                            <Link
                                to={content.quoteHref}
                                className="w-full sm:w-auto inline-flex items-center justify-center bg-primary text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-red-700 transition-all shadow-xl shadow-primary/20"
                            >
                                Get Free Quote
                            </Link>
                            <a
                                href={`tel:${CONTACT_PHONE_TEL}`}
                                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-white/20 transition-all"
                            >
                                <Phone className="w-5 h-5" />
                                Call {CONTACT_PHONE_DISPLAY}
                            </a>
                        </div>
                    </motion.div>
                </div>
            </section>

            {afterHero}

            <section className="py-24 bg-white border-b border-slate-50">
                <div className="container mx-auto px-4 max-w-4xl text-center">
                    <h2 className="text-3xl md:text-5xl font-display font-bold text-slate-900 mb-8 tracking-tight">
                        {content.vibeTitle} <span className="text-primary">{content.vibeAccent}</span>
                    </h2>
                    <p className="text-xl text-slate-600 leading-relaxed mb-8 italic font-medium">
                        "{content.vibeQuote}"
                    </p>
                    <p className="text-lg text-slate-700 leading-relaxed">
                        {content.vibeBody}
                    </p>
                </div>
            </section>

            <section className="py-24 bg-slate-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-5xl font-display font-bold text-slate-900 mb-6">The BrownBoot Way</h2>
                        <p className="text-xl text-slate-600 max-w-2xl mx-auto">We take the mystery out of the work. Here is how Kyle and the team get it done:</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-5 gap-4 lg:gap-8">
                        {processSteps.map((step, idx) => (
                            <motion.div
                                key={step.name}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                viewport={{ once: true }}
                                className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm relative group"
                            >
                                <div className="text-primary mb-6 group-hover:scale-110 transition-transform inline-block bg-red-50 p-4 rounded-2xl">
                                    <step.icon />
                                </div>
                                <h3 className="font-bold text-slate-900 mb-3">{step.name}</h3>
                                <p className="text-sm text-slate-600 leading-relaxed">{step.desc}</p>
                                <div className="absolute top-4 right-4 text-slate-100 font-display font-black text-4xl -z-0">
                                    0{idx + 1}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-24 bg-white relative overflow-hidden">
                <div className="container mx-auto px-4 max-w-5xl">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-8 leading-tight">
                                {content.valueTitle} <br />
                                <span className="text-primary">{content.valueAccent}</span>
                            </h2>
                            <p className="text-lg text-slate-600 mb-8 leading-relaxed font-medium">
                                {content.valueBody}
                            </p>
                            <div className="space-y-6">
                                {content.valueCards.map((card) => (
                                    <div key={card.title} className="flex items-start gap-4 bg-slate-50 p-6 rounded-2xl border border-slate-100">
                                        <div className="text-2xl font-bold text-primary">{card.label}</div>
                                        <div>
                                            <h4 className="font-bold text-slate-900">{card.title}</h4>
                                            <p className="text-sm text-slate-500">{card.description}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="bg-slate-900 rounded-[2.5rem] p-10 text-white relative shadow-2xl overflow-hidden group">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -mr-32 -mt-32 transition-transform group-hover:scale-110"></div>
                            <div className="relative z-10">
                                <div className="bg-primary/20 text-primary px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-6 inline-block">
                                    Pro Tip
                                </div>
                                <h3 className="text-2xl font-display font-bold mb-6">Cash Referrals</h3>
                                <p className="text-slate-300 mb-10 leading-relaxed text-lg italic">
                                    {content.referralCopy}
                                </p>
                                <a
                                    href="/referrals"
                                    className="inline-flex items-center gap-2 bg-primary text-white w-full justify-center py-5 rounded-2xl font-bold hover:bg-red-700 transition-all shadow-xl shadow-primary/20"
                                >
                                    Learn About Referrals
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-24 bg-slate-50">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-16">{content.detailsTitle}</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {content.details.map((detail) => (
                            <div key={detail.title} className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-lg transition-all">
                                <h4 className="text-xl font-bold text-slate-900 mb-4">{detail.title}</h4>
                                <p className="text-slate-600 leading-relaxed">{detail.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <RelatedLinks servicePath={new URL(content.canonical).pathname} />

            <section className="py-24 bg-white">
                <div className="container mx-auto px-4 text-center">
                    <div className="bg-slate-950 rounded-[3rem] p-12 md:p-24 relative overflow-hidden">
                        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/30 to-transparent"></div>
                        <div className="max-w-3xl mx-auto relative z-10">
                            <h2 className="text-3xl md:text-6xl font-display font-bold text-white mb-8 tracking-tight">Ready to Start <span className="text-primary">Step 1?</span></h2>
                            <p className="text-xl text-slate-400 mb-12 leading-relaxed">
                                Tell us about the rooms, the materials you have in mind, and how you use the space. We will follow up with a visit and a clear quote.
                            </p>
                            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 w-full mt-8">
                                <Link
                                    to={content.quoteHref}
                                    className="inline-flex items-center justify-center bg-primary text-white px-12 py-6 rounded-full font-bold text-xl hover:bg-red-700 transition-all shadow-2xl shadow-primary/40"
                                >
                                    Get Free Quote
                                </Link>
                                <a
                                    href={`tel:${CONTACT_PHONE_TEL}`}
                                    className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 text-white px-12 py-6 rounded-full font-bold text-xl hover:bg-white/20 transition-all shadow-2xl"
                                >
                                    <Phone className="w-5 h-5" />
                                    Call {CONTACT_PHONE_DISPLAY}
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ServiceLandingPage;
