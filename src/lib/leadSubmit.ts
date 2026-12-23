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
  photoPathnames?: string[];
  photoUploadFailed?: boolean;
};

export async function uploadQuotePhoto(file: Blob): Promise<string> {
  const body = new FormData();
  body.append("file", file, "quote-photo.jpg");
  const response = await fetch("/api/quote-photo", {
    method: "POST",
    body,
  });
  if (!response.ok) {
    throw new Error("Photo upload failed");
  }
  const data = (await response.json()) as { success?: boolean; pathname?: string };
  if (data.success !== true || !data.pathname) {
    throw new Error("Photo upload failed");
  }
  return data.pathname;
}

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
