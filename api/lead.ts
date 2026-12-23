import {
  createJobberLead,
  JobberConfigError,
  type LeadPayload,
} from "./lib/jobberLead.js";

type LeadRequestBody = LeadPayload & {
  company_website?: unknown;
  form?: unknown;
};

function json(status: number, body: Record<string, unknown>): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
    },
  });
}

function asTrimmedString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function asPhotoCount(value: unknown): number {
  if (typeof value !== "number" || !Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(5, Math.floor(value)));
}

function asPhotoPathnames(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item): item is string => typeof item === "string")
    .map((item) => item.trim())
    .filter(Boolean)
    .slice(0, 5);
}

function isHoneypotFilled(value: unknown): boolean {
  return asTrimmedString(value).length > 0;
}

export async function POST(request: Request): Promise<Response> {
  let body: LeadRequestBody;
  try {
    body = (await request.json()) as LeadRequestBody;
  } catch {
    return json(400, { success: false });
  }

  // Bots that fill the hidden field get the same success shape and no Jobber write.
  if (isHoneypotFilled(body.company_website)) {
    return json(200, { success: true });
  }

  const lead: LeadPayload = {
    form: body.form === "investment-guide" ? "investment-guide" : "quote",
    name: asTrimmedString(body.name),
    email: asTrimmedString(body.email),
    phone: asTrimmedString(body.phone),
    projectType: asTrimmedString(body.projectType),
    description: asTrimmedString(body.description),
    street: asTrimmedString(body.street),
    budget: asTrimmedString(body.budget),
    timeline: asTrimmedString(body.timeline),
    city: asTrimmedString(body.city),
    zip: asTrimmedString(body.zip),
    heardAbout: asTrimmedString(body.heardAbout),
    photoCount: asPhotoCount(body.photoCount),
    photoPathnames: asPhotoPathnames(body.photoPathnames),
    photoUploadFailed: body.photoUploadFailed === true,
  };

  if (!lead.name || !lead.email || !lead.phone) {
    return json(400, { success: false });
  }

  try {
    await createJobberLead(lead);
    return json(200, { success: true });
  } catch (error) {
    if (error instanceof JobberConfigError) {
      console.error("Jobber lead endpoint is missing credentials");
    } else {
      console.error("Jobber lead endpoint failed", error);
    }
    return json(502, { success: false });
  }
}
