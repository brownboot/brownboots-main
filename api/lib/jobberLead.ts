const JOBBER_GRAPHQL_URL = "https://api.getjobber.com/api/graphql";
const JOBBER_TOKEN_URL = "https://api.getjobber.com/api/oauth/token";
const JOBBER_GRAPHQL_VERSION = "2026-11-26";

export type LeadPayload = {
  form: "quote" | "investment-guide";
  name: string;
  email: string;
  phone: string;
  projectType: string;
  description: string;
  street: string;
  budget: string;
  timeline: string;
  city: string;
  zip: string;
  heardAbout: string;
  photoCount: number;
  photoPathnames: string[];
  photoUploadFailed: boolean;
};

type JobberCredentials = {
  clientId: string;
  clientSecret: string;
  refreshToken: string;
};

type CachedAccessToken = {
  token: string;
  expiresAtMs: number;
};

type GraphQlResponse<T> = {
  data?: T;
  errors?: { message?: string }[];
};

type ClientNode = {
  id: string;
  emails?: { address?: string | null }[] | null;
  phones?: { number?: string | null }[] | null;
};

export class JobberConfigError extends Error {
  constructor(message = "Jobber credentials are not configured") {
    super(message);
    this.name = "JobberConfigError";
  }
}

let cachedAccessToken: CachedAccessToken | null = null;

const PROJECT_LABELS: Record<string, string> = {
  kitchen: "Kitchen Remodeling",
  bathroom: "Bathroom Remodeling",
  basement: "Basement Remodeling",
  trim: "Trim Carpentry",
  "water-damage-restoration": "Water Damage Restoration",
  tile: "Tile Installation",
  flooring: "Flooring Installation",
  handyman: "Handyman Services",
  other: "Something Else",
};

const BUDGET_LABELS: Record<string, string> = {
  "under-10k": "Under $10,000",
  "10k-25k": "$10,000 - $25,000",
  "25k-50k": "$25,000 - $50,000",
  "50k-100k": "$50,000 - $100,000",
  "over-50k": "$50,000+",
  "over-100k": "Over $100,000",
  "not-sure": "Not sure yet",
};

const TIMELINE_LABELS: Record<string, string> = {
  asap: "As Soon As Possible",
  "1-3-months": "Within 1-3 Months",
  "3-6-months": "3-6 Months Out",
  planning: "Just in planning stage",
};

export function readJobberCredentials(
  env: NodeJS.ProcessEnv = process.env
): JobberCredentials {
  const clientId = env.JOBBER_CLIENT_ID?.trim() || "";
  const clientSecret = env.JOBBER_CLIENT_SECRET?.trim() || "";
  const refreshToken = env.JOBBER_REFRESH_TOKEN?.trim() || "";

  if (!clientId || !clientSecret || !refreshToken) {
    throw new JobberConfigError();
  }

  return { clientId, clientSecret, refreshToken };
}

export function resetJobberTokenCache(): void {
  cachedAccessToken = null;
}

function labelFor(map: Record<string, string>, value: string): string {
  if (!value) return "";
  return map[value] || value;
}

function splitName(fullName: string): { firstName: string; lastName: string } {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) {
    return { firstName: "Website", lastName: "Lead" };
  }
  if (parts.length === 1) {
    return { firstName: parts[0], lastName: "Lead" };
  }
  return { firstName: parts[0], lastName: parts.slice(1).join(" ") };
}

function digitsOnly(value: string): string {
  return value.replace(/\D/g, "");
}

function phonesMatch(left: string, right: string): boolean {
  const a = digitsOnly(left);
  const b = digitsOnly(right);
  if (!a || !b) return false;
  if (a === b) return true;
  return a.slice(-10) === b.slice(-10) && a.slice(-10).length === 10;
}

function emailsMatch(left: string, right: string): boolean {
  return left.trim().toLowerCase() === right.trim().toLowerCase();
}

export function buildLeadTitle(lead: LeadPayload): string {
  const project = labelFor(PROJECT_LABELS, lead.projectType) || "Website lead";
  const prefix = lead.form === "investment-guide" ? "Guide" : "Quote";
  const title = `${prefix}: ${project}`;
  return title.length <= 50 ? title : title.slice(0, 50);
}

export function buildLeadDetails(lead: LeadPayload): string {
  const lines = [
    lead.form === "investment-guide"
      ? "Source: Website investment guide form"
      : "Source: Website quote form",
    `Name: ${lead.name}`,
    `Email: ${lead.email}`,
    `Phone: ${lead.phone}`,
  ];

  if (lead.projectType) {
    lines.push(`Project type: ${labelFor(PROJECT_LABELS, lead.projectType)}`);
  }
  if (lead.description) {
    lines.push(`Project description: ${lead.description}`);
  }
  if (lead.street) {
    lines.push(`Street: ${lead.street}`);
  }
  if (lead.city) {
    lines.push(`City: ${lead.city}`);
  }
  if (lead.zip) {
    lines.push(`Zip: ${lead.zip}`);
  }
  if (lead.timeline) {
    lines.push(`Timeline: ${labelFor(TIMELINE_LABELS, lead.timeline)}`);
  }
  if (lead.budget) {
    lines.push(`Budget: ${labelFor(BUDGET_LABELS, lead.budget)}`);
  }
  if (lead.heardAbout) {
    lines.push(`Heard about us: ${lead.heardAbout}`);
  }
  if (lead.photoPathnames.length > 0) {
    lines.push(`Photos submitted: ${lead.photoPathnames.length}`);
  } else if (lead.photoCount > 0 || lead.photoUploadFailed) {
    lines.push("Photos were selected, but they could not be uploaded.");
  }

  return lines.join("\n");
}

async function refreshAccessToken(
  credentials: JobberCredentials
): Promise<string> {
  const now = Date.now();
  if (cachedAccessToken && cachedAccessToken.expiresAtMs > now + 30_000) {
    return cachedAccessToken.token;
  }

  const body = new URLSearchParams({
    client_id: credentials.clientId,
    client_secret: credentials.clientSecret,
    grant_type: "refresh_token",
    refresh_token: credentials.refreshToken,
  });

  const response = await fetch(JOBBER_TOKEN_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Accept: "application/json",
    },
    body,
  });

  if (!response.ok) {
    throw new Error(`Jobber token refresh failed with HTTP ${response.status}`);
  }

  const data = (await response.json()) as {
    access_token?: string;
    refresh_token?: string;
    expires_in?: number;
    warning?: string;
  };

  if (!data.access_token) {
    throw new Error("Jobber token refresh did not return an access token");
  }

  // Rotation must stay off: a new refresh token cannot be persisted without a database.
  if (data.refresh_token && data.refresh_token !== credentials.refreshToken) {
    console.error(
      "Jobber returned a rotated refresh token. Leave Refresh Token Rotation off for this app."
    );
  }

  const expiresInSec =
    typeof data.expires_in === "number" && data.expires_in > 0
      ? data.expires_in
      : 3600;

  cachedAccessToken = {
    token: data.access_token,
    expiresAtMs: now + expiresInSec * 1000,
  };

  return data.access_token;
}

async function jobberGraphql<T>(
  accessToken: string,
  query: string,
  variables?: Record<string, unknown>
): Promise<T> {
  const response = await fetch(JOBBER_GRAPHQL_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "X-JOBBER-GRAPHQL-VERSION": JOBBER_GRAPHQL_VERSION,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({ query, variables }),
  });

  if (response.status === 401) {
    cachedAccessToken = null;
    throw new Error("Jobber access token was rejected");
  }

  if (!response.ok) {
    throw new Error(`Jobber GraphQL request failed with HTTP ${response.status}`);
  }

  const payload = (await response.json()) as GraphQlResponse<T>;
  if (payload.errors?.length) {
    throw new Error(payload.errors[0]?.message || "Jobber GraphQL error");
  }
  if (!payload.data) {
    throw new Error("Jobber GraphQL response was missing data");
  }
  return payload.data;
}

async function findExistingClient(
  accessToken: string,
  lead: LeadPayload
): Promise<string | null> {
  const searchTerms = [lead.email, lead.phone].filter(Boolean);

  for (const searchTerm of searchTerms) {
    const data = await jobberGraphql<{
      clients?: { nodes?: ClientNode[] | null } | null;
    }>(
      accessToken,
      `query FindClients($searchTerm: String!) {
        clients(searchTerm: $searchTerm, first: 10) {
          nodes {
            id
            emails { address }
            phones { number }
          }
        }
      }`,
      { searchTerm }
    );

    const match = (data.clients?.nodes || []).find((client) => {
      const emailHit = (client.emails || []).some(
        (email) => email.address && emailsMatch(email.address, lead.email)
      );
      const phoneHit = (client.phones || []).some(
        (phone) => phone.number && phonesMatch(phone.number, lead.phone)
      );
      return emailHit || phoneHit;
    });

    if (match?.id) {
      return match.id;
    }
  }

  return null;
}

async function createClient(
  accessToken: string,
  lead: LeadPayload
): Promise<string> {
  const { firstName, lastName } = splitName(lead.name);
  const data = await jobberGraphql<{
    clientCreate?: {
      client?: { id?: string | null } | null;
      userErrors?: { message?: string | null }[] | null;
    } | null;
  }>(
    accessToken,
    `mutation CreateClient($input: ClientCreateInput!) {
      clientCreate(input: $input) {
        client { id }
        userErrors { message path }
      }
    }`,
    {
      input: {
        firstName,
        lastName,
        emails: [{ description: "MAIN", primary: true, address: lead.email }],
        phones: [
          {
            description: "MAIN",
            primary: true,
            number: lead.phone,
          },
        ],
      },
    }
  );

  const userErrors = data.clientCreate?.userErrors || [];
  const clientId = data.clientCreate?.client?.id;
  if (userErrors.length || !clientId) {
    throw new Error(userErrors[0]?.message || "Jobber clientCreate failed");
  }
  return clientId;
}

async function createRequest(
  accessToken: string,
  clientId: string,
  lead: LeadPayload
): Promise<string> {
  const data = await jobberGraphql<{
    requestCreate?: {
      request?: { id?: string | null } | null;
      userErrors?: { message?: string | null }[] | null;
    } | null;
  }>(
    accessToken,
    `mutation CreateRequest($input: RequestCreateInput!) {
      requestCreate(input: $input) {
        request { id title }
        userErrors { message path }
      }
    }`,
    {
      input: {
        clientId,
        title: buildLeadTitle(lead),
        assessment: {
          instructions: buildLeadDetails(lead),
        },
      },
    }
  );

  const userErrors = data.requestCreate?.userErrors || [];
  const requestId = data.requestCreate?.request?.id;
  if (userErrors.length || !requestId) {
    throw new Error(userErrors[0]?.message || "Jobber requestCreate failed");
  }
  return requestId;
}

async function createRequestNote(
  accessToken: string,
  requestId: string,
  message: string,
  attachmentUrls: string[] = []
): Promise<void> {
  const data = await jobberGraphql<{
    requestCreateNote?: {
      requestNote?: { id?: string | null } | null;
      userErrors?: { message?: string | null }[] | null;
    } | null;
  }>(
    accessToken,
    `mutation CreateRequestNote($requestId: EncodedId!, $input: RequestCreateNoteInput!) {
      requestCreateNote(requestId: $requestId, input: $input) {
        requestNote { id }
        userErrors { message path }
      }
    }`,
    {
      requestId,
      input: {
        message,
        attachments: attachmentUrls.map((url) => ({ url })),
      },
    }
  );

  const userErrors = data.requestCreateNote?.userErrors || [];
  if (userErrors.length || !data.requestCreateNote?.requestNote?.id) {
    throw new Error(userErrors[0]?.message || "Jobber requestCreateNote failed");
  }
}

async function countReadyRequestPhotos(
  accessToken: string,
  requestId: string
): Promise<number> {
  const data = await jobberGraphql<{
    request?: {
      noteAttachments?: {
        nodes?: { status?: string | null }[] | null;
      } | null;
    } | null;
  }>(
    accessToken,
    `query RequestPhotoStatus($id: EncodedId!) {
      request(id: $id) {
        noteAttachments(first: 10) {
          nodes { status }
        }
      }
    }`,
    { id: requestId }
  );

  return (data.request?.noteAttachments?.nodes || []).filter(
    (node) => node.status === "READY"
  ).length;
}

export type JobberLeadDeps = {
  photoStore?: import("./quotePhotos.js").QuotePhotoStore;
  sleep?: (ms: number) => Promise<void>;
};

async function attachLeadPhotos(
  accessToken: string,
  requestId: string,
  lead: LeadPayload,
  deps: JobberLeadDeps
): Promise<void> {
  const wantedPhotos = lead.photoPathnames.length > 0 || lead.photoUploadFailed || lead.photoCount > 0;
  if (!wantedPhotos) return;

  const store = deps.photoStore;
  const sleep = deps.sleep || ((ms: number) => new Promise((resolve) => setTimeout(resolve, ms)));

  try {
    if (lead.photoUploadFailed || lead.photoPathnames.length === 0 || !store) {
      throw new Error("Photo upload did not complete");
    }

    const { validateStoredPhotos } = await import("./quotePhotos.js");
    await validateStoredPhotos(store, lead.photoPathnames);
    const urls = [];
    for (const pathname of lead.photoPathnames) {
      urls.push(await store.signedGetUrl(pathname));
    }

    await createRequestNote(
      accessToken,
      requestId,
      "Photos from the website quote form.",
      urls
    );

    let readyCount = 0;
    for (let attempt = 0; attempt < 6; attempt += 1) {
      readyCount = await countReadyRequestPhotos(accessToken, requestId);
      if (readyCount >= lead.photoPathnames.length) break;
      await sleep(1000);
    }

    if (readyCount >= lead.photoPathnames.length) {
      await store.deletePhotos(lead.photoPathnames);
      return;
    }

    await createRequestNote(
      accessToken,
      requestId,
      "Photos were sent to Jobber, but the copy could not be confirmed. Temporary photo files were kept."
    );
  } catch (error) {
    console.error("Quote photo attachment failed", error);
    try {
      await createRequestNote(
        accessToken,
        requestId,
        "Photos could not be attached to this request."
      );
    } catch (noteError) {
      console.error("Could not note the photo attachment failure", noteError);
    }
  }
}

export async function createJobberLead(
  lead: LeadPayload,
  env: NodeJS.ProcessEnv = process.env,
  deps: JobberLeadDeps = {}
): Promise<void> {
  const credentials = readJobberCredentials(env);
  const accessToken = await refreshAccessToken(credentials);
  const existingClientId = await findExistingClient(accessToken, lead);
  const clientId = existingClientId || (await createClient(accessToken, lead));
  const requestId = await createRequest(accessToken, clientId, lead);
  const photoStore =
    deps.photoStore ||
    (lead.photoPathnames.length > 0
      ? (await import("./quotePhotos.js")).createBlobPhotoStore()
      : undefined);
  await attachLeadPhotos(accessToken, requestId, lead, {
    photoStore,
    sleep: deps.sleep,
  });
}
