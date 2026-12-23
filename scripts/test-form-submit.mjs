import assert from "node:assert/strict";
import { submitToFormSubmit } from "../src/lib/formSubmit.ts";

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

const payload = { name: "Test", email: "test@example.com" };
const originalFetch = globalThis.fetch;

async function withMock(mock, fn) {
  globalThis.fetch = mock;
  try {
    return await fn();
  } finally {
    globalThis.fetch = originalFetch;
  }
}

assert.equal(
  await withMock(async () => jsonResponse(200, { success: "true" }), () =>
    submitToFormSubmit(payload)
  ),
  true,
  "string success should count as success"
);

assert.equal(
  await withMock(async () => jsonResponse(200, { success: true }), () =>
    submitToFormSubmit(payload)
  ),
  true,
  "boolean success should count as success"
);

assert.equal(
  await withMock(async () => jsonResponse(500, { success: "true" }), () =>
    submitToFormSubmit(payload)
  ),
  false,
  "HTTP errors must not count as success"
);

assert.equal(
  await withMock(async () => jsonResponse(200, { success: "false" }), () =>
    submitToFormSubmit(payload)
  ),
  false,
  "FormSubmit success false must not count as success"
);

assert.equal(
  await withMock(
    async () => ({
      ok: true,
      status: 200,
      headers: { get: () => "text/html" },
      async json() {
        throw new Error("not json");
      },
    }),
    () => submitToFormSubmit(payload)
  ),
  false,
  "HTML responses must not count as success"
);

let networkFailed = false;
try {
  await withMock(async () => {
    throw new Error("network down");
  }, () => submitToFormSubmit(payload));
} catch {
  networkFailed = true;
}
assert.equal(networkFailed, true, "network errors should throw so callers can show the error UI");

console.log("form submit mock tests passed");
