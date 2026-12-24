import ServiceLandingPage from '../../components/services/ServiceLandingPage';
import BeforeAfterSlider from '../../components/shared/BeforeAfterSlider';
import { drywallComparisons } from '../../lib/drywallComparisons';

const DrywallComparisons = () => {
    return (
        <section className="border-b border-slate-100 bg-slate-50 py-20" aria-labelledby="drywall-comparisons-heading">
            <div className="container mx-auto px-4">
                <div className="mx-auto mb-12 max-w-3xl text-center">
                    <h2 id="drywall-comparisons-heading" className="mb-4 text-3xl font-display font-bold tracking-tight text-slate-900 md:text-5xl">
                        Before and After Drywall Work
                    </h2>
                    <p className="text-lg leading-relaxed text-slate-600">
                        Drag the handle, or use the arrow keys, to compare each repair. The photos are labeled Before and After.
                    </p>
                </div>

                <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 md:grid-cols-3 md:gap-6">
                    {drywallComparisons.map((comparison) => (
                        <figure key={comparison.id} className="mx-auto w-full max-w-md md:max-w-none">
                            <BeforeAfterSlider
                                beforeSrc={comparison.beforeSrc}
                                afterSrc={comparison.afterSrc}
                                beforeAlt={comparison.beforeAlt}
                                afterAlt={comparison.afterAlt}
                                width={comparison.width}
                                height={comparison.height}
                                label={`${comparison.title} before and after comparison`}
                            />
                            <figcaption className="mt-4 text-center">
                                <h3 className="font-display text-xl font-bold text-slate-900">{comparison.title}</h3>
                                <p className="mt-2 text-sm leading-relaxed text-slate-600">{comparison.description}</p>
                            </figcaption>
                        </figure>
                    ))}
                </div>
            </div>
        </section>
    );
};

const DrywallRepair = () => {
    return (
        <ServiceLandingPage
            afterHero={<DrywallComparisons />}
            content={{
                seoTitle: "Drywall Repair Manor PA | Walls, Ceilings & Patch Work",
                seoDescription: "Drywall repair from Manor, PA. BrownBoot patches damaged walls and ceilings, cuts out ruined drywall, and finishes the surfaces for Westmoreland County homes.",
                seoKeywords: "Drywall Repair Manor PA, Drywall Patch Westmoreland County, Ceiling Drywall Repair, Wall Repair After Leak, Residential Drywall Irwin PA",
                canonical: "https://www.brownbootrr.com/services/drywall-repair",
                schemaName: "Drywall Repair",
                heroImage: "/gallery/drywall-oak-kitchen.webp",
                heroImageAlt: "Finished drywall repair with smooth walls and ceiling in an oak-cabinet kitchen",
                heroObjectPosition: "center top",
                heroTitle: "Drywall Repair for the",
                heroAccent: "Walls and Ceilings You Live With.",
                heroBody: "A hole, a stain, or a soft patch of drywall can leave a room looking unfinished. We repair residential walls and ceilings with the same drywall work we already do on remodeling, handyman, and water-damage jobs.",
                quoteHref: "/quote",
                vibeTitle: "Patch the Damage,",
                vibeAccent: "Then Finish the Surface.",
                vibeQuote: "You don't need a different contractor for every hole, stain, or soft spot in the drywall. You need the damaged area opened or patched, then finished so the wall is ready to use.",
                vibeBody: "BrownBoot is an owner-operated remodeling and repair company based in Manor, not a large general contractor. Drywall repair here means interior patches, ceiling repairs, and replacing ruined drywall after a leak or everyday damage. If a job needs a different trade or a bigger scope, we will say so.",
                valueTitle: "What Drywall Repair",
                valueAccent: "Actually Involves.",
                valueBody: "A drywall problem is rarely only the mark you see. We look at the damaged area, what caused it, and whether a patch or a replacement will leave the wall ready for paint or the next finish.",
                valueCards: [
                    {
                        label: "Repair",
                        title: "Damaged Drywall Out",
                        description: "Soft drywall, stains, and holes get addressed so new material is not covering a wet or broken base.",
                    },
                    {
                        label: "Finish",
                        title: "Walls and Ceilings Put Back",
                        description: "Patches and replacement pieces are finished so the repaired surface matches the rest of the room.",
                    },
                ],
                referralCopy: "Know a neighbor with damaged drywall? Refer them and we'll pay you a 3% commission in cash once their project is finished.",
                detailsTitle: "Drywall Work Homeowners Ask Us About",
                details: [
                    {
                        title: "Wall and Ceiling Patches",
                        description: "Holes, cracks, and damaged spots get patched and finished so the room does not keep looking unfinished.",
                    },
                    {
                        title: "Drywall After a Leak",
                        description: "Cut out damaged drywall, patch walls and ceilings, and finish the surfaces so stains and soft spots are not left behind.",
                    },
                    {
                        title: "Prep Before Other Finishes",
                        description: "Damaged drywall gets addressed before tile or other finish work goes on. The finish follows the surface it is set on.",
                    },
                ],
            }}
        />
    );
};

export default DrywallRepair;
