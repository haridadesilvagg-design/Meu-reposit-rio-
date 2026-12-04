import type { Config } from "@netlify/functions";
import QRCode from "qrcode";

export default async (req: Request) => {
  const u = new URL(req.url);
  const id = u.searchParams.get("id") || "";
  if (!/^[A-Za-z0-9]{8,32}$/.test(id)) return new Response("Bad request", { status: 400 });
  const origin = Netlify.env.get("PUBLIC_URL") || u.origin;
  const svg = await QRCode.toString(`${origin}/p/${id}`, { type: "svg", margin: 1, errorCorrectionLevel: "M", color: { dark: "#120d10", light: "#ffffff" } });
  const headers: Record<string, string> = { "content-type": "image/svg+xml", "cache-control": "public, max-age=86400" };
  if (u.searchParams.has("download")) headers["content-disposition"] = `attachment; filename="presente-snow-love-${id}.svg"`;
  return new Response(svg, { headers });
};

export const config: Config = { path: "/api/qr", method: "GET" };
