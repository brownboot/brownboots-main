import { del, head, issueSignedToken, presignUrl, put } from "@vercel/blob";

export const QUOTE_PHOTO_PREFIX = "quote-photos/";
export const MAX_STORED_PHOTO_BYTES = 4 * 1024 * 1024;
export const SIGNED_GET_TTL_MS = 24 * 60 * 60 * 1000;

const PATHNAME_PATTERN = /^quote-photos\/[0-9a-f-]{36}\.(jpg|jpeg|png|webp)$/;
const ALLOWED_CONTENT_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);

export type StoredPhoto = {
  pathname: string;
  contentType: string;
  size: number;
};

export type QuotePhotoStore = {
  putPhoto(bytes: Uint8Array, contentType: string, extension: string): Promise<StoredPhoto>;
  headPhoto(pathname: string): Promise<StoredPhoto | null>;
  signedGetUrl(pathname: string): Promise<string>;
  deletePhotos(pathnames: string[]): Promise<void>;
};

export function isQuotePhotoPathname(pathname: string): boolean {
  return PATHNAME_PATTERN.test(pathname);
}

export function detectImageType(bytes: Uint8Array): { contentType: string; extension: string } | null {
  if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return { contentType: "image/jpeg", extension: "jpg" };
  }
  if (
    bytes.length >= 8 &&
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47
  ) {
    return { contentType: "image/png", extension: "png" };
  }
  if (
    bytes.length >= 12 &&
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x45 &&
    bytes[10] === 0x42 &&
    bytes[11] === 0x50
  ) {
    return { contentType: "image/webp", extension: "webp" };
  }
  return null;
}

export function createBlobPhotoStore(): QuotePhotoStore {
  return {
    async putPhoto(bytes, contentType, extension) {
      const pathname = `${QUOTE_PHOTO_PREFIX}${crypto.randomUUID()}.${extension}`;
      const blob = await put(pathname, Buffer.from(bytes), {
        access: "private",
        contentType,
        addRandomSuffix: false,
      });
      return {
        pathname: blob.pathname,
        contentType,
        size: bytes.byteLength,
      };
    },
    async headPhoto(pathname) {
      try {
        const metadata = await head(pathname);
        return {
          pathname: metadata.pathname,
          contentType: metadata.contentType || "",
          size: metadata.size,
        };
      } catch {
        return null;
      }
    },
    async signedGetUrl(pathname) {
      const validUntil = Date.now() + SIGNED_GET_TTL_MS;
      const token = await issueSignedToken({
        pathname,
        operations: ["get"],
        validUntil,
      });
      const { presignedUrl } = await presignUrl(token, {
        operation: "get",
        pathname,
        access: "private",
        validUntil,
        useCache: false,
      });
      return presignedUrl;
    },
    async deletePhotos(pathnames) {
      if (pathnames.length === 0) return;
      await del(pathnames);
    },
  };
}

export async function validateStoredPhotos(
  store: QuotePhotoStore,
  pathnames: string[]
): Promise<StoredPhoto[]> {
  if (pathnames.length > 5) {
    throw new Error("Too many photos");
  }

  const photos: StoredPhoto[] = [];
  for (const pathname of pathnames) {
    if (!isQuotePhotoPathname(pathname)) {
      throw new Error("Photo pathname is not allowed");
    }
    const photo = await store.headPhoto(pathname);
    if (!photo || photo.pathname !== pathname) {
      throw new Error("Photo was not found in the quote photo store");
    }
    if (!ALLOWED_CONTENT_TYPES.has(photo.contentType)) {
      throw new Error("Photo type is not allowed");
    }
    if (photo.size <= 0 || photo.size > MAX_STORED_PHOTO_BYTES) {
      throw new Error("Photo size is not allowed");
    }
    photos.push(photo);
  }
  return photos;
}
