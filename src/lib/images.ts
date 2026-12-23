export const IMAGE_SIZES: Record<string, { width: number; height: number }> = {
  "/about-kyle.webp": { width: 509, height: 529 },
  "/bathroom-after-1.webp": { width: 768, height: 1024 },
  "/framing-1.webp": { width: 1024, height: 768 },
  "/gallery-basement.webp": { width: 640, height: 640 },
  "/gallery-bathroom.webp": { width: 640, height: 640 },
  "/gallery-kitchen.webp": { width: 640, height: 640 },
  "/gallery-trim.webp": { width: 640, height: 640 },
  "/gallery-windows.webp": { width: 640, height: 640 },
  "/hero-home-v3.webp": { width: 768, height: 1024 },
  "/kitchen-after-2.webp": { width: 1024, height: 768 },
  "/kitchen-during-1.webp": { width: 768, height: 1024 },
  "/living-after-1.webp": { width: 768, height: 1024 },
  "/logo-navbar.webp": { width: 1024, height: 274 },
  "/logo-primary.webp": { width: 1024, height: 916 },
  "/process-1-v2.webp": { width: 768, height: 1024 },
  "/process-2-v2.webp": { width: 1024, height: 768 },
  "/process-3-v2.webp": { width: 768, height: 1024 },
  "/process-4-v3.webp": { width: 1024, height: 768 },
  "/process-5-v2.webp": { width: 768, height: 1024 },
  "/project-bedroom-before-1.webp": { width: 768, height: 1024 },
  "/project-kitchen-before-1.webp": { width: 1024, height: 679 },
};

export function imageSize(src: string): { width: number; height: number } | undefined {
  return IMAGE_SIZES[src];
}
