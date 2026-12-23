import { Link } from "react-router-dom";
import { Mail, Phone } from "lucide-react";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_TEL,
} from "../../lib/site";

export function FormSubmitError() {
  return (
    <div
      role="alert"
      className="rounded-3xl border border-red-200 bg-red-50 px-6 py-5 text-left text-slate-800"
    >
      <p className="font-bold text-slate-900 mb-2">
        We couldn&apos;t send your request just now.
      </p>
      <p className="text-slate-600 leading-relaxed mb-4">
        Please try again in a moment, or reach us directly and we&apos;ll help you from there.
      </p>
      <div className="flex flex-col gap-3">
        <a
          href={`tel:${CONTACT_PHONE_TEL}`}
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-primary px-4 py-3 font-bold text-white hover:bg-red-700 transition-colors whitespace-nowrap"
        >
          <Phone className="w-4 h-4 shrink-0" />
          Call {CONTACT_PHONE_DISPLAY}
        </a>
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 font-bold text-slate-700 hover:border-primary hover:text-primary transition-colors text-sm sm:text-base"
        >
          <Mail className="w-4 h-4 shrink-0" />
          {CONTACT_EMAIL}
        </a>
      </div>
      <p className="mt-4 text-sm text-slate-500">
        You can also use our{" "}
        <Link to="/contact" className="font-bold text-primary hover:underline">
          contact page
        </Link>
        .
      </p>
    </div>
  );
}
