import { useEffect } from "react";
import {
  getGoogleAdsPhoneConversionLabel,
  isBrownBootPhoneHref,
  isGoogleAdsEnabled,
  loadGoogleAdsTag,
  trackGoogleAdsPhoneConversion,
} from "../lib/googleAds";

export function GoogleAdsTracking() {
  useEffect(() => {
    if (!isGoogleAdsEnabled()) {
      return;
    }

    loadGoogleAdsTag();

    if (!getGoogleAdsPhoneConversionLabel()) {
      return;
    }

    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest("a[href^='tel:']");
      if (!(link instanceof HTMLAnchorElement)) return;
      if (!isBrownBootPhoneHref(link.getAttribute("href"))) return;
      trackGoogleAdsPhoneConversion();
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
