import type { Config, Context } from "@netlify/functions";
import { gifts, json, mpGet, mpToken, applyPayment, type Gift } from "../lib/shared.mts";

/* Consulta o Mercado Pago quando o webhook ainda não chegou. */
async function checkMp(g: Gift) {
  if (!mpToken()) return;
  try {
    const out: any = await mpGet(`/v1/payments/search?external_reference=${encodeURIComponent(g.id)}&sort=date_created&criteria=desc`);
    for (const p of Array.isArray(out?.results) ? out.results : []) if (await applyPayment(p)) return;
  } catch (e) { console.error("consulta Mercado Pago falhou", e); }
}

export default async (req: Request, context: Context) => {
  const id = context.params.id || "";
  if (!/^[A-Za-z0-9]{8,32}$/.test(id)) return json({ error: "not_found" }, 404);
  const store = gifts();
  let g = (await store.get(id, { type: "json" })) as Gift | null;
  if (!g) return json({ error: "not_found" }, 404);

  if (g.status !== "paid" && new URL(req.url).searchParams.has("status")) {
    await checkMp(g);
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
