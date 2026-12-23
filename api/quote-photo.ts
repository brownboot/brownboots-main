import {
  createBlobPhotoStore,
  detectImageType,
  MAX_STORED_PHOTO_BYTES,
} from "./lib/quotePhotos.js";

function json(status: number, body: Record<string, unknown>): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
    },
  });
}

export async function POST(request: Request): Promise<Response> {
  const contentLength = Number(request.headers.get("content-length") || "0");
  if (contentLength > MAX_STORED_PHOTO_BYTES + 64 * 1024) {
    return json(413, { success: false });
  }

  let file: File | null = null;
  try {
    const form = await request.formData();
    const value = form.get("file");
    file = value instanceof File ? value : null;
  } catch {
    return json(400, { success: false });
  }

  if (!file || file.size <= 0 || file.size > MAX_STORED_PHOTO_BYTES) {
    return json(400, { success: false });
  }

  const bytes = new Uint8Array(await file.arrayBuffer());
  const detected = detectImageType(bytes);
  if (!detected) {
    return json(400, { success: false });
  }

  try {
    const stored = await createBlobPhotoStore().putPhoto(
      bytes,
      detected.contentType,
      detected.extension
    );
    return json(200, { success: true, pathname: stored.pathname });
  } catch (error) {
    console.error("Quote photo upload failed", error);
    return json(502, { success: false });
  }
}
