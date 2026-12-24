/**
 * Google Ads conversion tracking.
 *
 * Optional Vite env vars override the constants when set:
 *   VITE_GOOGLE_ADS_CONVERSION_ID
 *   VITE_GOOGLE_ADS_LEAD_CONVERSION_LABEL
 *   VITE_GOOGLE_ADS_PHONE_CONVERSION_LABEL
 *
 * The site loads googletagmanager only when the conversion ID is a real AW-
 * identifier. The lead conversion fires only after a successful quote submit.
 * The phone conversion fires only when a tel: link for (724) 995-3320 is clicked.
 */

export const GOOGLE_ADS_CONVERSION_ID = "AW-17907175041";
export const GOOGLE_ADS_LEAD_CONVERSION_LABEL = "su6ICL7Rn-QcEIGd59pC";
export const GOOGLE_ADS_PHONE_CONVERSION_LABEL = "q5ZvCMHEwNMdEIGd59pC";

const CONVERSION_ID_PATTERN = /^AW-\d+$/;

type GoogleAdsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
};

function readConfiguredValue(envValue: string | undefined, fallback: string): string {
  const fromEnv = envValue?.trim() ?? "";
  if (fromEnv) return fromEnv;
  return fallback.trim();
}

export function getGoogleAdsConversionId(): string {
  return readConfiguredValue(
    import.meta.env.VITE_GOOGLE_ADS_CONVERSION_ID,
    GOOGLE_ADS_CONVERSION_ID,
  );
}

export function getGoogleAdsLeadConversionLabel(): string {
  return readConfiguredValue(
    import.meta.env.VITE_GOOGLE_ADS_LEAD_CONVERSION_LABEL,
    GOOGLE_ADS_LEAD_CONVERSION_LABEL,
  );
}

export function getGoogleAdsPhoneConversionLabel(): string {
  return readConfiguredValue(
    import.meta.env.VITE_GOOGLE_ADS_PHONE_CONVERSION_LABEL,
    GOOGLE_ADS_PHONE_CONVERSION_LABEL,
  );
}

export function isGoogleAdsConversionId(value: string): boolean {
  return CONVERSION_ID_PATTERN.test(value);
}

export function isGoogleAdsEnabled(): boolean {
  return isGoogleAdsConversionId(getGoogleAdsConversionId());
}

function getGtag(): ((...args: unknown[]) => void) | null {
  if (typeof window === "undefined") return null;
  const adsWindow = window as GoogleAdsWindow;
  return typeof adsWindow.gtag === "function" ? adsWindow.gtag : null;
}

export function loadGoogleAdsTag(): void {
  if (typeof window === "undefined" || typeof document === "undefined") return;

  const conversionId = getGoogleAdsConversionId();
  if (!isGoogleAdsConversionId(conversionId)) return;

  const adsWindow = window as GoogleAdsWindow;
  adsWindow.dataLayer = adsWindow.dataLayer || [];
  if (typeof adsWindow.gtag !== "function") {
    adsWindow.gtag = function gtag(...args: unknown[]) {
      adsWindow.dataLayer?.push(args);
    };
  }

  const existing = document.querySelector(`script[data-google-ads="${conversionId}"]`);
  if (!existing) {
    adsWindow.gtag("js", new Date());
    adsWindow.gtag("config", conversionId);

    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(conversionId)}`;
    script.dataset.googleAds = conversionId;
    document.head.appendChild(script);
  }
}

function fireConversion(label: string): void {
  if (!isGoogleAdsEnabled() || !label) return;

  const conversionId = getGoogleAdsConversionId();
  const gtag = getGtag();
  if (!gtag) return;

  gtag("event", "conversion", {
    send_to: `${conversionId}/${label}`,
  });
}

export function trackGoogleAdsLeadConversion(): void {
  fireConversion(getGoogleAdsLeadConversionLabel());
}

export function trackGoogleAdsPhoneConversion(): void {
  fireConversion(getGoogleAdsPhoneConversionLabel());
}

export function isBrownBootPhoneHref(href: string | null): boolean {
  if (!href) return false;
  const digits = href.replace(/\D/g, "");
  return digits === "17249953320" || digits === "7249953320";
}
