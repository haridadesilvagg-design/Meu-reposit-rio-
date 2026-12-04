import type { Config } from "@netlify/functions";
import { applyCeletus, json } from "../lib/shared.mts";

/* Webhook da Celetus. Ela manda a chave da conta no cabeçalho Api-Token. */
export default async (req: Request) => {
  const token = Netlify.env.get("CELETUS_TOKEN") || "";
  if (!token) return json({ ok: false, error: "não configurado" }, 503);
  if ((req.headers.get("api-token") || "").trim() !== token.trim()) {
    console.warn("webhook Celetus com token inválido");
    return json({ ok: false }, 401);
  }
  let msg: any;
  try { msg = await req.json(); } catch { return json({ ok: false }, 400); }
  const ok = await applyCeletus(msg);
  console.log("webhook Celetus", msg?.event_type, msg?.order_code, msg?.trackingParameters?.src, ok ? "pago" : "sem mudança");
  return json({ ok: true });
};

export const config: Config = { path: "/api/celetus/webhook", method: "POST" };
