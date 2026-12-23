import assert from "node:assert/strict";
import { LEAD_ENDPOINT, submitLead } from "../src/lib/leadSubmit.ts";
import { POST } from "../api/lead.ts";
import {
  buildLeadDetails,
  buildLeadTitle,
  createJobberLead,
  resetJobberTokenCache,
} from "../api/lib/jobberLead.ts";

function jsonResponse(status, body) {
  return {
    ok: status >= 200 && status < 300,
    status,
    headers: {
      get(name) {
        return name.toLowerCase() === "content-type" ? "application/json" : null;
      },
    },
    async json() {
      return body;
    },
  };
}

const originalFetch = globalThis.fetch;
const originalEnv = { ...process.env };

async function withMock(mock, fn) {
  globalThis.fetch = mock;
  try {
    return await fn();
  } finally {
    globalThis.fetch = originalFetch;
  }
}

function restoreEnv() {
  for (const key of Object.keys(process.env)) {
    if (!(key in originalEnv)) {
      delete process.env[key];
    }
  }
  Object.assign(process.env, originalEnv);
}

assert.equal(LEAD_ENDPOINT, "/api/lead");

const payload = {
  form: "quote",
  name: "Test Homeowner",
  email: "homeowner@example.com",
  phone: "7245550199",
};

assert.equal(
  await withMock(async (url) => {
    assert.equal(url, "/api/lead");
    assert.equal(String(url).includes("formsubmit.co"), false);
    return jsonResponse(200, { success: true });
  }, () => submitLead(payload)),
  true,
  "successful lead endpoint responses should count as success"
);

assert.equal(
  await withMock(async () => jsonResponse(502, { success: false }), () =>
    submitLead(payload)
  ),
  false,
  "HTTP errors must not count as success"
);

assert.equal(
  await withMock(async () => jsonResponse(200, { success: false }), () =>
    submitLead(payload)
  ),
  false,
  "success false must not count as success"
);

let networkFailed = false;
try {
  await withMock(async () => {
    throw new Error("network down");
  }, () => submitLead(payload));
} catch {
  networkFailed = true;
}
assert.equal(networkFailed, true, "network errors should throw so callers can show the error UI");

const quoteLead = {
  form: "quote",
  name: "Jane Doe",
  email: "jane@example.com",
  phone: "(724) 555-0100",
  projectType: "tile",
  description: "Replace the hall bath floor tile.",
  street: "115 McMahon Dr.",
  budget: "not-sure",
  timeline: "asap",
  city: "Manor",
  zip: "15665",
  heardAbout: "Neighbor referral",
  photoCount: 2,
  photoPathnames: [
    "quote-photos/11111111-1111-4111-8111-111111111111.jpg",
    "quote-photos/22222222-2222-4222-8222-222222222222.jpg",
  ],
  photoUploadFailed: false,
};

assert.equal(buildLeadTitle(quoteLead), "Quote: Tile Installation");
assert.match(buildLeadDetails(quoteLead), /Project type: Tile Installation/);
assert.match(buildLeadDetails(quoteLead), /Project description: Replace the hall bath floor tile\./);
assert.match(buildLeadDetails(quoteLead), /Street: 115 McMahon Dr\./);
assert.match(buildLeadDetails(quoteLead), /Budget: Not sure yet/);
assert.match(buildLeadDetails(quoteLead), /Timeline: As Soon As Possible/);
assert.match(buildLeadDetails(quoteLead), /City: Manor/);
assert.match(buildLeadDetails(quoteLead), /Zip: 15665/);
assert.match(buildLeadDetails(quoteLead), /Heard about us: Neighbor referral/);
assert.match(buildLeadDetails(quoteLead), /Photos submitted: 2/);

resetJobberTokenCache();
delete process.env.JOBBER_CLIENT_ID;
delete process.env.JOBBER_CLIENT_SECRET;
delete process.env.JOBBER_REFRESH_TOKEN;

const missingCredsResponse = await POST(
  new Request("http://localhost/api/lead", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(quoteLead),
  })
);
assert.equal(missingCredsResponse.status, 502);
assert.deepEqual(await missingCredsResponse.json(), { success: false });

const honeypotCalls = [];
const honeypotResponse = await withMock(async (url) => {
  honeypotCalls.push(String(url));
  throw new Error("honeypot should not call Jobber");
}, () =>
  POST(
    new Request("http://localhost/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...quoteLead,
        company_website: "https://spam.example",
      }),
    })
  )
);
assert.equal(honeypotResponse.status, 200);
assert.deepEqual(await honeypotResponse.json(), { success: true });
assert.equal(honeypotCalls.length, 0);

process.env.JOBBER_CLIENT_ID = "test-client-id";
process.env.JOBBER_CLIENT_SECRET = "test-client-secret";
process.env.JOBBER_REFRESH_TOKEN = "test-refresh-token";
resetJobberTokenCache();

const deleted = [];
const photoStore = {
  async headPhoto(pathname) {
    return { pathname, contentType: "image/jpeg", size: 1200 };
  },
  async signedGetUrl(pathname) {
    return `https://signed.example/${pathname}`;
  },
  async deletePhotos(pathnames) {
    deleted.push(...pathnames);
  },
  async putPhoto() {
    throw new Error("lead creation should not upload photos");
  },
};

const jobberCalls = [];
await withMock(async (url, options = {}) => {
  const href = String(url);
  jobberCalls.push({ href, body: options.body });
  assert.equal(href.includes("formsubmit.co"), false);

  if (href === "https://api.getjobber.com/api/oauth/token") {
    return jsonResponse(200, {
      access_token: "access-token",
      refresh_token: "test-refresh-token",
      expires_in: 3600,
    });
  }

  const parsed = JSON.parse(String(options.body || "{}"));
  if (String(parsed.query || "").includes("FindClients")) {
    return jsonResponse(200, {
      data: {
        clients: {
          nodes: [
            {
              id: "client-1",
              emails: [{ address: "jane@example.com" }],
              phones: [{ number: "7245550100" }],
            },
          ],
        },
      },
    });
  }

  if (String(parsed.query || "").includes("CreateRequestNote")) {
    assert.equal(parsed.variables.requestId, "request-1");
    assert.equal(parsed.variables.input.attachments.length, 2);
    assert.match(parsed.variables.input.attachments[0].url, /^https:\/\/signed\.example\//);
    return jsonResponse(200, {
      data: {
        requestCreateNote: {
          requestNote: { id: "note-1" },
          userErrors: [],
        },
      },
    });
  }

  if (String(parsed.query || "").includes("CreateRequest")) {
    assert.equal(parsed.variables.input.clientId, "client-1");
    assert.equal(parsed.variables.input.title, "Quote: Tile Installation");
    assert.match(parsed.variables.input.assessment.instructions, /jane@example.com/);
    assert.match(parsed.variables.input.assessment.instructions, /Street: 115 McMahon Dr\./);
    assert.match(parsed.variables.input.assessment.instructions, /Photos submitted: 2/);
    return jsonResponse(200, {
      data: {
        requestCreate: {
          request: { id: "request-1", title: "Quote: Tile Installation" },
          userErrors: [],
        },
      },
    });
  }

  if (String(parsed.query || "").includes("RequestPhotoStatus")) {
    return jsonResponse(200, {
      data: {
        request: {
          noteAttachments: {
            nodes: [{ status: "READY" }, { status: "READY" }],
          },
        },
      },
    });
  }

  throw new Error(`Unexpected Jobber call: ${parsed.query || href}`);
}, () => createJobberLead(quoteLead, process.env, { photoStore, sleep: async () => undefined }));

assert.equal(
  jobberCalls.some((call) => call.href.includes("formsubmit.co")),
  false
);
assert.equal(
  jobberCalls.some((call) => String(call.body || "").includes("CreateClient")),
  false,
  "existing clients should be reused"
);
assert.deepEqual(deleted, quoteLead.photoPathnames);

const failedNotes = [];
resetJobberTokenCache();
await withMock(async (url, options = {}) => {
  const href = String(url);
  if (href === "https://api.getjobber.com/api/oauth/token") {
    return jsonResponse(200, {
      access_token: "access-token",
      refresh_token: "test-refresh-token",
      expires_in: 3600,
    });
  }
  const parsed = JSON.parse(String(options.body || "{}"));
  if (String(parsed.query || "").includes("FindClients")) {
    return jsonResponse(200, { data: { clients: { nodes: [] } } });
  }
  if (String(parsed.query || "").includes("CreateClient")) {
    return jsonResponse(200, {
      data: { clientCreate: { client: { id: "client-2" }, userErrors: [] } },
    });
  }
  if (String(parsed.query || "").includes("mutation CreateRequest(")) {
    return jsonResponse(200, {
      data: {
        requestCreate: {
          request: { id: "request-2", title: "Quote: Tile Installation" },
          userErrors: [],
        },
      },
    });
  }
  if (String(parsed.query || "").includes("CreateRequestNote")) {
    failedNotes.push(parsed.variables.input.message);
    return jsonResponse(200, {
      data: {
        requestCreateNote: {
          requestNote: { id: "note-fail" },
          userErrors: [],
        },
      },
    });
  }
  throw new Error(`Unexpected Jobber call: ${parsed.query || href}`);
}, () =>
  createJobberLead(
    { ...quoteLead, photoPathnames: ["https://evil.example/photo.jpg"] },
    process.env,
    {
      photoStore: {
        async headPhoto() {
          throw new Error("arbitrary URLs must not be looked up");
        },
        async signedGetUrl() {
          throw new Error("arbitrary URLs must not be signed");
        },
        async deletePhotos() {},
        async putPhoto() {
          throw new Error("unused");
        },
      },
      sleep: async () => undefined,
    }
  )
);
assert.deepEqual(failedNotes, ["Photos could not be attached to this request."]);

const { POST: uploadPhoto } = await import("../api/quote-photo.ts");
const badUpload = await uploadPhoto(
  new Request("http://localhost/api/quote-photo", {
    method: "POST",
    body: (() => {
      const form = new FormData();
      form.append("file", new Blob(["not-an-image"], { type: "text/plain" }), "note.txt");
      return form;
    })(),
  })
);
assert.equal(badUpload.status, 400);

restoreEnv();
resetJobberTokenCache();
console.log("lead submit mock tests passed");
