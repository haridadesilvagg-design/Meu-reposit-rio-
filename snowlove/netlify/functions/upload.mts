import type { Config } from "@netlify/functions";
import { media, newId, json } from "../lib/shared.mts";

const TYPES: Record<string, string> = {
  "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp",
  "audio/mp4": "m4a", "audio/webm": "webm", "audio/mpeg": "mp3", "audio/ogg": "ogg", "audio/aac": "aac", "audio/x-m4a": "m4a",
};
const MAX = 4 * 1024 * 1024;

export default async (req: Request) => {
  const type = (req.headers.get("content-type") || "").split(";")[0].trim().toLowerCase();
  const ext = TYPES[type];
  if (!ext) return json({ error: "Tipo de arquivo não aceito." }, 415);
  const buf = await req.arrayBuffer();
  if (!buf.byteLength) return json({ error: "Arquivo vazio." }, 400);
  if (buf.byteLength > MAX) return json({ error: "Arquivo grande demais (máximo 4 MB)." }, 413);
  const key = `${newId(18)}.${ext}`;
  await media().set(key, buf, { metadata: { type, uploadedAt: Date.now() } });
  return json({ key });
};

export const config: Config = {
  path: "/api/upload",
  method: "POST",
  rateLimit: { windowLimit: 40, windowSize: 60, aggregateBy: ["ip", "domain"] },
};
