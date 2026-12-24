export type GalleryPhoto = {
  src: string;
  alt: string;
  label?: string;
  width: number;
  height: number;
};

export const galleryPhotos: GalleryPhoto[] = [
  {
    src: "/gallery/bathroom-walk-in-shower.webp",
    alt: "Finished bathroom with a walk-in tiled shower and white double vanity",
    label: "Bathroom Remodel",
    width: 1400,
    height: 1050,
  },
  {
    src: "/gallery/kitchen-gray.webp",
    alt: "Finished kitchen with gray cabinets, white island, and pendant lights",
    label: "Kitchen Update",
    width: 1400,
    height: 1050,
  },
  {
    src: "/gallery/kitchen-white-shaker.webp",
    alt: "Finished kitchen with white shaker cabinets, black countertops, and wood-look flooring",
    label: "Kitchen Update",
    width: 1086,
    height: 1448,
  },
  {
    src: "/gallery/flooring-living.webp",
    alt: "Finished living room with new wood-look plank flooring",
    label: "Flooring Installation",
    width: 1050,
    height: 1400,
  },
  {
    src: "/gallery/flooring-dining.webp",
    alt: "Finished dining area with new wood-look plank flooring",
    label: "Flooring Installation",
    width: 1050,
    height: 1400,
  },
  {
    src: "/gallery/bathroom-vanity.webp",
    alt: "Finished bathroom with a dark vanity, granite top, and wood-look flooring",
    label: "Bathroom Remodel",
    width: 1050,
    height: 1400,
  },
  {
    src: "/gallery/door-entry.webp",
    alt: "Finished white entry door with new trim and hardware",
    label: "Interior Trim",
    width: 1050,
    height: 1400,
  },
  {
    src: "/gallery/door-glass.webp",
    alt: "Finished interior door with glass panes and new casing",
    label: "Interior Trim",
    width: 1080,
    height: 1351,
  },
  {
    src: "/gallery/door-interior.webp",
    alt: "Finished white six-panel interior door with new trim",
    label: "Interior Trim",
    width: 1080,
    height: 1351,
  },
  {
    src: "/gallery/deck-trex.webp",
    alt: "Finished composite deck with dark railings",
    label: "Deck",
    width: 1050,
    height: 1400,
  },
  {
    src: "/gallery/deck-pressure-treated.webp",
    alt: "Finished wood deck with stairs and dark railings",
    label: "Deck",
    width: 1050,
    height: 1400,
  },
  {
    src: "/gallery/window-glass-block.webp",
    alt: "Finished glass-block window with a center vent",
    label: "Interior Trim",
    width: 1050,
    height: 1400,
  },
  {
    src: "/gallery/bathroom-light-fixture.webp",
    alt: "Finished bathroom vanity light installed above a round mirror",
    label: "Bathroom Remodel",
    width: 1050,
    height: 1400,
  },
];

export const recentProjectPhotos: GalleryPhoto[] = [
  galleryPhotos[0],
  galleryPhotos[2],
  galleryPhotos[1],
  galleryPhotos[3],
];
