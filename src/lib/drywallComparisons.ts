export type DrywallComparison = {
  id: string;
  title: string;
  description: string;
  beforeSrc: string;
  afterSrc: string;
  beforeAlt: string;
  afterAlt: string;
  width: number;
  height: number;
};

// Swap a photo by replacing the file at the same path, or by changing the path here.
export const drywallComparisons: DrywallComparison[] = [
  {
    id: "oak-kitchen",
    title: "Oak kitchen walls and ceiling",
    description: "Opened walls and ceiling around the range, then finished smooth.",
    beforeSrc: "/gallery/drywall-before-oak-kitchen.webp",
    afterSrc: "/gallery/drywall-after-oak-kitchen.webp",
    beforeAlt: "Oak-cabinet kitchen with unfinished drywall, an open ceiling, and exposed framing beside the range",
    afterAlt: "Same oak-cabinet kitchen with finished walls and ceiling around the range",
    width: 1372,
    height: 1829,
  },
  {
    id: "ceiling-hood",
    title: "Ceiling beside the range hood",
    description: "A hole in the ceiling next to the hood, closed and finished.",
    beforeSrc: "/gallery/drywall-before-ceiling-hood.webp",
    afterSrc: "/gallery/drywall-after-ceiling-hood.webp",
    beforeAlt: "Open hole in a ceiling beside a cream range hood with dark wood trim",
    afterAlt: "Finished ceiling beside the same cream range hood, with the hole closed",
    width: 1500,
    height: 2000,
  },
  {
    id: "outlet",
    title: "Wall around the outlet",
    description: "A rough cut around an outlet box, patched back to a clean opening.",
    beforeSrc: "/gallery/drywall-before-outlet.webp",
    afterSrc: "/gallery/drywall-after-outlet.webp",
    beforeAlt: "Rough drywall cut around an open electrical outlet box on a wall",
    afterAlt: "Finished wall with a neat rectangular opening around the same outlet box",
    width: 1500,
    height: 2000,
  },
];
