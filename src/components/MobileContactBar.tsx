import { MessageSquare, Phone } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { CONTACT_PHONE_SMS } from "../lib/site";

export function MobileContactBar() {
  const { pathname } = useLocation();
  const normalizedPath = pathname.replace(/\/$/, "") || "/";

  if (normalizedPath === "/quote") {
    return null;
  }

  return (
    <div
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur-md shadow-[0_-8px_24px_rgba(15,23,42,0.08)]"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <nav
        aria-label="Quick contact"
        className="grid grid-cols-2 gap-2 px-3 py-3"
      >
        <a
          href="tel:+17249953320"
          aria-label="Call BrownBoot at (724) 995-3320"
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-900 px-3 py-3 text-sm font-bold text-white"
        >
          <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
          Call
        </a>
        <a
          href={CONTACT_PHONE_SMS}
          aria-label="Text BrownBoot at (724) 995-3320"
          className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-3 py-3 text-sm font-bold text-slate-900"
        >
          <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
          Text us
        </a>
        <Link
          to="/quote"
          aria-label="Request a quote"
          className="col-span-2 inline-flex items-center justify-center rounded-2xl bg-primary px-3 py-3 text-sm font-bold text-white"
        >
          Request a Quote
        </Link>
      </nav>
    </div>
  );
}
