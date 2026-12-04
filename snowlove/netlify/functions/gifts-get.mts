import type { Config, Context } from "@netlify/functions";
import { gifts, json, pagbankBase, applyOrder, type Gift } from "../lib/shared.mts";

/* Consulta o PagBank quando o webhook ainda não chegou. */
async function checkPagbank(g: Gift) {
  const token = Netlify.env.get("PAGBANK_TOKEN");
  if (!token || !g.checkoutId) return;
  try {
    const r = await fetch(`${pagbankBase()}/checkouts/${encodeURIComponent(g.checkoutId)}`, {
      headers: { Authorization: `Bearer ${token}`, Accept: "application/json" },
    });
    if (!r.ok) return;
    const c: any = await r.json();
    const orders: any[] = Array.isArray(c?.orders) ? c.orders : [];
    for (const o of orders) {
      // o pedido pode vir resumido; busca completo se precisar
      let order = o;
      if (!Array.isArray(o?.charges) && typeof o?.id === "string") {
        const ro = await fetch(`${pagbankBase()}/orders/${encodeURIComponent(o.id)}`, { headers: { Authorization: `Bearer ${token}`, Accept: "application/json" } });
        if (ro.ok) order = await ro.json();
      }
      if (!order.reference_id) order.reference_id = g.id;
      if (await applyOrder(order)) return;
    }
  } catch (e) { console.error("consulta PagBank falhou", e); }
}

export default async (req: Request, context: Context) => {
  const id = context.params.id || "";
  if (!/^[A-Za-z0-9]{8,32}$/.test(id)) return json({ error: "not_found" }, 404);
  const store = gifts();
  let g = (await store.get(id, { type: "json" })) as Gift | null;
  if (!g) return json({ error: "not_found" }, 404);

  if (g.status !== "paid" && new URL(req.url).searchParams.has("status")) {
    await checkPagbank(g);
    g = (await store.get(id, { type: "json" })) as Gift;
  }
  if (g.status !== "paid") return json({ status: "pending" });

  const d = g.data;
  return json({
    status: "paid",
    gift: {
      preset: d.preset, to: d.to, from: d.from, cover: d.cover, letter: d.letter, signoff: d.signoff,
      photos: d.photos.map((p) => ({ url: `/api/media/${p.key}`, caption: p.caption })),
      music: d.music, voiceUrl: d.voiceKey ? `/api/media/${d.voiceKey}` : null,
      openAt: d.openAt, voucher: d.voucher, createdAt: g.createdAt,
    },
  });
};

export const config: Config = { path: "/api/gifts/:id", method: "GET" };
