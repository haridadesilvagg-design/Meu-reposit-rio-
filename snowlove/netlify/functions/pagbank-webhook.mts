import type { Config } from "@netlify/functions";
import { applyOrder, json } from "../lib/shared.mts";

async function sha256hex(s: string) {
  const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return Array.from(new Uint8Array(d), (b) => b.toString(16).padStart(2, "0")).join("");
}

export default async (req: Request) => {
  const raw = await req.text();
  const token = Netlify.env.get("PAGBANK_TOKEN") || "";
  const sig = (req.headers.get("x-authenticity-token") || "").toLowerCase();
  // PagBank assina com SHA-256 de "{token}-{corpo bruto}"
  if (!token || !sig || (await sha256hex(`${token}-${raw}`)) !== sig) {
    console.warn("webhook com assinatura inválida");
    return json({ ok: false }, 401);
  }
  let body: any;
  try { body = JSON.parse(raw); } catch { return json({ ok: false }, 400); }
  // Notificação de pedido (pagamento). Notificações de checkout (ex.: EXPIRED) são só registradas.
  if (Array.isArray(body?.charges)) {
    const ok = await applyOrder(body);
    console.log("webhook pedido", body.id, body.reference_id, ok ? "pago" : "sem mudança");
  } else {
    console.log("webhook checkout", body?.id, body?.status);
  }
  return json({ ok: true });
};

export const config: Config = { path: "/api/pagbank/webhook", method: "POST" };
