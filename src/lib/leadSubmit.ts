export const LEAD_ENDPOINT = "/api/lead";

type LeadSubmitResponse = {
  success?: boolean;
};

export type LeadSubmitPayload = {
  form: "quote";
  name?: string;
  email?: string;
  phone?: string;
  projectType?: string;
  description?: string;
  street?: string;
  budget?: string;
  timeline?: string;
  city?: string;
  zip?: string;
  heardAbout?: string;
  photoCount?: number;
};

export async function submitLead(payload: LeadSubmitPayload): Promise<boolean> {
  const response = await fetch(LEAD_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    return false;
  }

  const contentType = response.headers.get("content-type") || "";
  if (!contentType.includes("application/json")) {
    return false;
  }

  let data: LeadSubmitResponse | null = null;
  try {
    data = (await response.json()) as LeadSubmitResponse;
  } catch {
    return false;
  }

  return data?.success === true;
}
