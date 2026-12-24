export const SITE_ORIGIN = "https://www.brownbootrr.com";

export const CONTACT_PHONE_DISPLAY = "(724) 995-3320";
export const CONTACT_PHONE_TEL = "724-995-3320";
export const CONTACT_PHONE_SMS = "sms:+17249953320";
export const CONTACT_EMAIL = "contact@brownbootrr.com";

export function canonicalUrl(pathOrUrl: string): string {
  if (pathOrUrl.startsWith("http://") || pathOrUrl.startsWith("https://")) {
    try {
      const url = new URL(pathOrUrl);
      url.protocol = "https:";
      url.host = "www.brownbootrr.com";
      if (url.pathname !== "/" && url.pathname.endsWith("/")) {
        url.pathname = url.pathname.slice(0, -1);
      }
      return url.pathname === "/" ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${url.pathname}`;
    } catch {
      return pathOrUrl;
    }
  }

  const path = pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`;
  if (path === "/") {
    return `${SITE_ORIGIN}/`;
  }
  return `${SITE_ORIGIN}${path.replace(/\/$/, "")}`;
}
