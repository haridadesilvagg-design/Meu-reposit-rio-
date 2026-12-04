import type { Config, Context } from "@netlify/functions";
import { gifts, media, PRESETS, MUSIC_IDS, EXTRA_IDS, priceCents, newId, json, mpBase, mpToken, type Gift } from "../lib/shared.mts";

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const ytOk = (u: string) => /(?:youtu\.be\/|v=|\/embed\/|\/shorts\/|\/live\/)([A-Za-z0-9_-]{11})/.test(u);
const KEY_RE = /^[A-Za-z0-9]{10,40}\.(jpg|png|webp|m4a|webm|mp3|ogg|aac)$/;

export default async (req: Request, context: Context) => {
  let b: any;
  try { b = await req.json(); } catch { return json({ error: "Pedido inválido." }, 400); }

  const preset = str(b.preset, 40);
  if (!PRESETS[preset]) return json({ error: "Modelo de presente inválido." }, 400);
  const to = str(b.to, 40);
  if (!to) return json({ error: "Falta o nome de quem recebe." }, 400);
  const letter = str(b.letter, 1500);
  if (!letter) return json({ error: "Falta a carta." }, 400);
  const email = str(b.email, 120);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return json({ error: "E-mail inválido." }, 400);

  const extras: string[] = Array.isArray(b.extras) ? [...new Set(b.extras.filter((x: unknown) => typeof x === "string" && EXTRA_IDS.includes(x)))] as string[] : [];
  const has = (x: string) => extras.includes(x);

  const maxPhotos = has("morePhotos") ? 15 : 5;
  const photos = (Array.isArray(b.photos) ? b.photos : []).slice(0, maxPhotos)
    .filter((p: any) => p && typeof p.key === "string" && KEY_RE.test(p.key))
    .map((p: any) => ({ key: p.key, caption: str(p.caption, 40) }));

  let music: Gift["data"]["music"] = null;
  if (has("youtube") && b.music?.type === "youtube" && ytOk(str(b.music.url, 300))) music = { type: "youtube", url: str(b.music.url, 300) };
  else if (b.music?.type === "track" && MUSIC_IDS.includes(b.music.id)) music = { type: "track", id: b.music.id };

  const voiceKey = has("voice") && typeof b.voiceKey === "string" && KEY_RE.test(b.voiceKey) ? b.voiceKey : null;
  let openAt: string | null = null;
  if (has("openAt") && b.openAt) { const d = new Date(b.openAt); if (!isNaN(+d) && +d > Date.now()) openAt = d.toISOString(); }
  const voucher = has("voucher") && str(b.voucher?.title, 60) ? { title: str(b.voucher.title, 60), detail: str(b.voucher.detail, 160) } : null;

  // Só cobra o extra que foi de fato preenchido.
  const billed = extras.filter((x) =>
    (x === "morePhotos" && photos.length > 5) || (x === "voice" && voiceKey) || (x === "youtube" && music?.type === "youtube") ||
    (x === "openAt" && openAt) || (x === "voucher" && voucher));

  // Confere se os arquivos enviados existem.
  const m = media();
  for (const k of [...photos.map((p: any) => p.key), ...(voiceKey ? [voiceKey] : [])]) {
    if (!(await m.getMetadata(k))) return json({ error: "Um dos arquivos não chegou. Tente de novo." }, 400);
  }

  const token = mpToken();
  if (!token) return json({ error: "O pagamento ainda não está configurado nesta loja. Tente mais tarde." }, 503);

  const id = newId();
  const amount = priceCents(billed);
  const gift: Gift = {
    id, status: "pending", createdAt: new Date().toISOString(), email, amount, extras: billed,
    data: { preset, to, from: str(b.from, 40), cover: PRESETS[preset].monogram && b.cover === "monogram" ? "monogram" : "name",
      letter, signoff: str(b.signoff, 60), photos, music, voiceKey, openAt, voucher },
  };

  const origin = Netlify.env.get("PUBLIC_URL") || new URL(req.url).origin;
  const back = `${origin}/criar/?pedido=${id}`;
  const payload = {
    external_reference: id,
    items: [{ id: "presente", title: "Presente digital Snow love", quantity: 1, unit_price: amount / 100, currency_id: "BRL" }],
    payer: { email },
    back_urls: { success: back, pending: back, failure: back },
    auto_return: "approved",
    notification_url: `${origin}/api/mp/webhook`,
    statement_descriptor: "SNOWLOVE",
    // boleto fica de fora: o presente precisa sair na hora
    payment_methods: { excluded_payment_types: [{ id: "ticket" }] },
    expires: true,
    expiration_date_to: new Date(Date.now() + 2 * 86400e3 - 3 * 3600e3).toISOString().replace(/Z$/, "-03:00"),
  };

  const r = await fetch(`${mpBase()}/checkout/preferences`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json", "X-Idempotency-Key": id },
    body: JSON.stringify(payload),
  });
  const out: any = await r.json().catch(() => null);
  const payUrl = out?.init_point;
  if (!r.ok || !payUrl) {
    console.error("Mercado Pago preferência falhou", r.status, JSON.stringify(out)?.slice(0, 800));
    return json({ error: "Não conseguimos abrir o pagamento agora. Tente de novo em instantes." }, 502);
  }
  gift.preferenceId = out.id; gift.payUrl = payUrl;
  await gifts().setJSON(id, gift);
  return json({ id, payUrl });
};

export const config: Config = {
  path: "/api/gifts",
  method: "POST",
  rateLimit: { windowLimit: 10, windowSize: 60, aggregateBy: ["ip", "domain"] },
};
