import ServiceLandingPage from '../../components/services/ServiceLandingPage';

const HandymanServices = () => {
    return (
        <ServiceLandingPage
            content={{
                seoTitle: "Handyman Services Manor PA | Home Repairs & Finish Work",
                seoDescription: "Select handyman services for Westmoreland County homeowners. BrownBoot handles interior repairs, finish fixes, fixture swaps, and punch-list work without treating your house like a job site for a large crew.",
                seoKeywords: "Handyman Services Manor PA, Home Repair Westmoreland County, Interior Home Repairs, Punch List Work, Residential Handyman Irwin PA",
                canonical: "https://www.brownbootrr.com/services/handyman-services",
                schemaName: "Handyman Services",
                heroImage: "/gallery-trim.webp",
                heroImageAlt: "Finished interior trim and carpentry detail",
                heroTitle: "Handyman Services for the",
                heroAccent: "Repairs That Keep Adding Up.",
                heroBody: "Some jobs are too small for a full remodel and too important to keep putting off. We take on select residential repairs and finish work for homeowners who want the same care we bring to a larger project.",
                quoteHref: "/quote?service=handyman",
                vibeTitle: "Small Jobs,",
                vibeAccent: "Same Standard.",
                vibeQuote: "You don't need a different contractor for every sticking door, loose rail, or patch of damaged drywall. You need someone who will show up, fix the actual problem, and leave the room ready to use.",
                vibeBody: "BrownBoot is an owner-operated remodeling and repair company, not a large general contractor. Handyman work here means interior repairs, finish fixes, and practical updates that fit the rest of what we already do: carpentry, flooring, tile, kitchens, baths, and basements. If a job needs a different trade or a bigger scope, we will say so instead of stretching a small visit into something it is not.",
                valueTitle: "The Right Size Job,",
                valueAccent: "Handled Properly.",
                valueBody: "A short list of repairs can still take planning. We look at what is broken, what caused it, and whether a simple fix will last, then we quote the work that actually needs to happen.",
                valueCards: [
                    {
                        label: "Scope",
                        title: "Select Repair Work",
                        description: "Interior fixes, finish repairs, hardware, and punch-list items. We stay with residential work we can complete cleanly.",
                    },
                    {
                        label: "Fit",
                        title: "Tied to Real Remodeling",
                        description: "Many repair visits sit next to trim, flooring, or tile work. That helps when a small fix is really part of a larger room update.",
                    },
                ],
                referralCopy: "Know a neighbor with a list of home repairs? Refer them and we'll pay you a 3% commission in cash once their project is finished.",
                detailsTitle: "Handyman Work Homeowners Ask Us About",
                details: [
                    {
                        title: "Interior Repairs",
                        description: "Sticking doors, damaged trim, drywall patches, loose hardware, and the everyday fixes that make a room feel unfinished.",
                    },
                    {
                        title: "Finish and Fixture Updates",
                        description: "Swapping worn fixtures, resetting trim, and cleaning up the details after a larger project or a move-in punch list.",
                    },
                    {
                        title: "Help After a Remodel",
                        description: "The leftover items that show up once you live with a new kitchen, bath, or floor: adjustments, touch-ups, and small corrections.",
                    },
                ],
            }}
        />
    );
};

export default HandymanServices;
