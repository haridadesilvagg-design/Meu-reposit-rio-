import type { Config } from "@netlify/functions";
import { applyPayment, json, mpGet, mpToken } from "../lib/shared.mts";

/* Notificação do Mercado Pago. Não confiamos no corpo: só pegamos o id do pagamento
   e lemos o pagamento direto da API com o nosso token. */
export default async (req: Request) => {
  const u = new URL(req.url);
  let body: any = {};
  try { body = await req.json(); } catch {}
  const type = body?.type || body?.topic || u.searchParams.get("type") || u.searchParams.get("topic");
  const pid = String(body?.data?.id ?? u.searchParams.get("data.id") ?? u.searchParams.get("id") ?? "");
  if (type !== "payment" || !/^\d{1,20}$/.test(pid) || !mpToken()) return json({ ok: true });
  const pay = await mpGet(`/v1/payments/${pid}`);
  const ok = await applyPayment(pay);
  console.log("webhook pagamento", pid, pay?.external_reference, pay?.status, ok ? "pago" : "sem mudança");
  return json({ ok: true });
};

export const config: Config = { path: "/api/mp/webhook", method: "POST" };
