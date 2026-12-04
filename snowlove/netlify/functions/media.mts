import type { Config, Context } from "@netlify/functions";
import { media } from "../lib/shared.mts";

export default async (req: Request, context: Context) => {
  const key = context.params.key || "";
  if (!/^[A-Za-z0-9]{10,40}\.(jpg|png|webp|m4a|webm|mp3|ogg|aac)$/.test(key)) return new Response("Not found", { status: 404 });
  const entry = await media().getWithMetadata(key, { type: "arrayBuffer" });
  if (entry === null) return new Response("Not found", { status: 404 });
  const type = (entry.metadata as { type?: string })?.type || "application/octet-stream";
  return new Response(entry.data as ArrayBuffer, {
    headers: { "content-type": type, "cache-control": "public, max-age=31536000, immutable", "accept-ranges": "none" },
  });
};

export const config: Config = { path: "/api/media/:key", method: "GET" };
