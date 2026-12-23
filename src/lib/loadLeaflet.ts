const LEAFLET_CSS = "/vendor/leaflet/leaflet.css";
const LEAFLET_JS = "/vendor/leaflet/leaflet.js";

let leafletPromise: Promise<any> | null = null;

function ensureCss() {
  if (document.querySelector(`link[data-leaflet-css="true"]`)) {
    return;
  }

  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = LEAFLET_CSS;
  link.setAttribute("data-leaflet-css", "true");
  document.head.appendChild(link);
}

export function loadLeaflet(): Promise<any> {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("Leaflet can only load in the browser."));
  }

  if ((window as any).L) {
    return Promise.resolve((window as any).L);
  }

  if (leafletPromise) {
    return leafletPromise;
  }

  leafletPromise = new Promise((resolve, reject) => {
    ensureCss();

    const existing = document.querySelector<HTMLScriptElement>(
      `script[data-leaflet-js="true"]`,
    );
    if (existing) {
      existing.addEventListener("load", () => resolve((window as any).L));
      existing.addEventListener("error", () =>
        reject(new Error("Failed to load Leaflet.")),
      );
      return;
    }

    const script = document.createElement("script");
    script.src = LEAFLET_JS;
    script.async = true;
    script.setAttribute("data-leaflet-js", "true");
    script.onload = () => resolve((window as any).L);
    script.onerror = () => {
      leafletPromise = null;
      reject(new Error("Failed to load Leaflet."));
    };
    document.body.appendChild(script);
  });

  return leafletPromise;
}
